import React from 'react'
import ArticleCollection from './ArticleCollection'
import { getHeadings, getMarkdownLines } from '../data/headings'

const FOOTNOTE_DEFINITION = /^\s*\[\^([^\]]+)\]:\s*(.*)$/

function parseFootnotes(lines) {
  const definitions = new Map()
  const bodyLines = []

  for (const line of lines) {
    const definition = line.match(FOOTNOTE_DEFINITION)
    if (!definition) {
      bodyLines.push(line)
      continue
    }
    const [, id, text] = definition
    if (definitions.has(id)) throw new Error('Duplicate footnote definition: ' + id)
    definitions.set(id, text)
  }

  const numbers = new Map()
  for (const line of bodyLines) {
    for (const match of line.matchAll(/\[\^([^\]]+)\]/g)) {
      const id = match[1]
      if (!definitions.has(id)) throw new Error('Missing footnote definition: ' + id)
      if (!numbers.has(id)) numbers.set(id, numbers.size + 1)
    }
  }

  return { lines: bodyLines, definitions, numbers }
}

function renderInline(text, keyPrefix, footnoteContext) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\[\^[^\]]+\])/g).filter(Boolean)
  return tokens.map((token, index) => {
    const key = keyPrefix + '-' + index
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={key}>{renderInline(token.slice(2, -2), key, footnoteContext)}</strong>
    }
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const external = /^https?:\/\//.test(link[2])
      const download = !external && /\.pdf(?:$|[?#])/i.test(link[2])
      return <a key={key} href={link[2]} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} download={download ? true : undefined}>{renderInline(link[1], key, footnoteContext)}</a>
    }
    const footnote = token.match(/^\[\^([^\]]+)\]$/)
    if (footnote && footnoteContext && footnoteContext.numbers.has(footnote[1])) {
      const number = footnoteContext.numbers.get(footnote[1])
      const referenceCount = (footnoteContext.referenceCounts.get(footnote[1]) || 0) + 1
      footnoteContext.referenceCounts.set(footnote[1], referenceCount)
      const referenceId = 'wiki-footnote-ref-' + number + '-' + referenceCount
      return <sup id={referenceId} key={key}><a href={'#wiki-footnote-' + number} aria-label={'脚注' + number}>{number}</a></sup>
    }
    return token
  })
}

function tableCells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
}

function isTableDivider(line) {
  const cells = tableCells(line)
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell))
}

function isBlockStart(lines, index) {
  const line = lines[index].trim()
  return /^#{1,4}\s/.test(line) || /^\{\{list:[^}]+\}\}$/.test(line) || /^!\[[^\]]*\]\([^)]+\)$/.test(line) || /^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line) || /^\|/.test(line) || /^---+$/.test(line)
}

export default function MarkdownArticle({ content, articleLists = {} }) {
  const parsedFootnotes = parseFootnotes(getMarkdownLines(content))
  const lines = parsedFootnotes.lines
  const footnoteContext = { numbers: parsedFootnotes.numbers, referenceCounts: new Map() }
  const headingsByLine = new Map(getHeadings(lines.join('\n')).map(heading => [heading.index, heading]))
  const elements = []
  const headings = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index].trim()
    if (!line) { index += 1; continue }

    const listDirective = line.match(/^\{\{list:[^}]+\}\}$/)
    if (listDirective) {
      elements.push(<ArticleCollection key={'list-' + index} collection={articleLists[listDirective[0]] || {}} />)
      index += 1
      continue
    }

    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/)
    if (image) {
      elements.push(<figure className="wiki-image" key={'image-' + index}><img src={image[2]} alt={image[1]} loading="lazy" /></figure>)
      index += 1
      continue
    }

    const heading = headingsByLine.get(index)
    if (heading) {
      const { level, label, id } = heading
      const children = renderInline(label, id, footnoteContext)
      const Tag = 'h' + level
      elements.push(<Tag id={id} key={id}>{children}</Tag>)
      if (level <= 3) headings.push({ id, label: heading.text, level })
      index += 1
      continue
    }

    if (/^---+$/.test(line)) {
      elements.push(<hr key={'rule-' + index} />)
      index += 1
      continue
    }

    if (/^\|/.test(line)) {
      const tableLines = []
      while (index < lines.length && /^\s*\|/.test(lines[index])) tableLines.push(lines[index++])
      const rows = tableLines.filter((row, rowIndex) => rowIndex !== 1 || !isTableDivider(row)).map(tableCells)
      const [header, ...body] = rows
      elements.push(
        <div className="wiki-table-scroll" key={'table-' + index}>
          <table>
            <thead><tr>{header.map((cell, cellIndex) => <th key={cellIndex}>{renderInline(cell, 'table-head-' + index + '-' + cellIndex, footnoteContext)}</th>)}</tr></thead>
            <tbody>{body.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell, 'table-' + index + '-' + rowIndex + '-' + cellIndex, footnoteContext)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )
      continue
    }

    if (/^\s*[-*]\s+/.test(lines[index]) || /^\s*\d+\.\s+/.test(lines[index])) {
      const ordered = /^\s*\d+\.\s+/.test(lines[index])
      const List = ordered ? 'ol' : 'ul'
      const items = []
      while (index < lines.length && (/^\s*[-*]\s+/.test(lines[index]) || /^\s*\d+\.\s+/.test(lines[index]))) {
        items.push(lines[index].replace(/^\s*(?:[-*]|\d+\.)\s+/, '').trim())
        index += 1
      }
      elements.push(<List key={'list-' + index}>{items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, 'list-' + index + '-' + itemIndex, footnoteContext)}</li>)}</List>)
      continue
    }

    const paragraph = [line]
    index += 1
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines, index)) {
      paragraph.push(lines[index].trim())
      index += 1
    }
    const paragraphText = paragraph.join(' ')
    const featureLink = /^→\s*\[[^\]]+\]\([^)]+\)$/.test(paragraphText)
    elements.push(<p className={featureLink ? 'wiki-feature-link' : undefined} key={'paragraph-' + index}>{renderInline(paragraphText, 'paragraph-' + index, footnoteContext)}</p>)
  }

  return (
    <div className="wiki-markdown">
      {headings.length > 1 && (
        <nav className="wiki-toc" aria-label="記事目次">
          <h2>目次</h2>
          <ol>{headings.map(heading => <li className={'wiki-toc-level-' + heading.level} key={heading.id}><a href={'#' + heading.id}>{heading.label}</a></li>)}</ol>
        </nav>
      )}
      <div className="wiki-markdown-body">
        {elements}
        {parsedFootnotes.numbers.size > 0 && <section className="wiki-footnotes" aria-label="脚注">
          <hr />
          <ol>{[...parsedFootnotes.numbers.entries()].map(([id, number]) => {
            const referenceCount = footnoteContext.referenceCounts.get(id) || 0
            return <li id={'wiki-footnote-' + number} key={id}>
              {renderInline(parsedFootnotes.definitions.get(id), 'wiki-footnote-' + number)}
              {Array.from({ length: referenceCount }, (_, index) => <a className="wiki-footnote-backref" href={'#wiki-footnote-ref-' + number + '-' + (index + 1)} aria-label="本文へ戻る" key={index}> ↩</a>)}
            </li>
          })}</ol>
        </section>}
      </div>
    </div>
  )
}
