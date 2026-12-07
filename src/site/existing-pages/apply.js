import Link from 'next/link'
import Wrapper from '../components/wrapper'

const applicationForm = 'https://docs.google.com/forms/d/e/1FAIpQLSdWS2WnwcJzYkVQO4yTDaKNWCgiW9U0WMb_YFLsTHXNzIK7Og/viewform'

export default function Home() {
    return (
        <Wrapper id="apply" title="募集要項" desc="東北地区学生YMCA 渓水寮は2027年4月入寮生を募集します。大学生・大学院生・研究生・通信制の学校に在籍する学生などが対象です。月額費用は53,000円です。">
            <div className="apply-main-container apply-page">
                <section className="apply-process" aria-labelledby="apply-process-title">
                    <p className="apply-kicker">2027 ENTRY</p>
                    <h2 className="apply-page-title" id="apply-process-title">入寮までの流れ</h2>
                    <p className="apply-intro">
                        2027年4月入寮生を募集します。対象は、寮での共同生活を共に送れる大学生・大学院生・研究生・通信制の学校に在籍する学生などで、東北大学の学生に限りません。
                    </p>
                    <dl className="apply-periods" aria-label="選考期間">
                        <div>
                            <dt>早期募集</dt>
                            <dd>2026年11月28日〜2027年2月8日</dd>
                        </div>
                        <div>
                            <dt>一般募集</dt>
                            <dd>2027年2月24日〜3月5日</dd>
                        </div>
                    </dl>
                    <p className="apply-period-note">申込み自体は期間外も可能です。見学・面接は原則として各期間内に行いますが、期間外をご希望の場合は個別にご相談ください。</p>
                    <ol className="apply-steps">
                        <li className="apply-step">
                            <span className="apply-step-number" aria-hidden="true">01</span>
                            <div className="apply-step-content">
                                <h3>問い合わせ</h3>
                                <p>見学・入寮を希望する方は、申込フォームをご記入のうえ、公式LINE（推奨）またはメールでご連絡ください。</p>
                                <div className="apply-contact-actions">
                                    <a className="apply-contact-primary" href={applicationForm}>申込フォーム <span aria-hidden="true">↗</span></a>
                                    <a href="https://lin.ee/6XMmw9l" target="_blank" rel="noopener noreferrer">公式LINE <span aria-hidden="true">↗</span></a>
                                    <a href="mailto:ryo@keisuiryo.jp">メールで問い合わせる <span aria-hidden="true">↗</span></a>
                                    <Link href="/faq/">よくある質問 <span aria-hidden="true">↗</span></Link>
                                </div>
                            </div>
                        </li>
                        <li className="apply-step">
                            <span className="apply-step-number" aria-hidden="true">02</span>
                            <div className="apply-step-content">
                                <h3>見学</h3>
                                <p>寮を見学し、生活や運営についてご説明します。受験当日や直前の見学にも対応できます。見学を希望される方は、見学・入寮選考書類の１〜３をご記入ください。</p>
                                <p>見学後、入寮選考を希望する場合は面接に進みます。面接を希望される方は、面接までに書類と作文を記入・提出してください。見学後その場で面接を希望する場合も、面接までに提出が必要です。</p>
                                <div className="apply-contact-actions">
                                    <Link href="/visit-selection-form/">見学・入寮選考書類を見る <span aria-hidden="true">↗</span></Link>
                                </div>
                            </div>
                        </li>
                        <li className="apply-step">
                            <span className="apply-step-number" aria-hidden="true">03</span>
                            <div className="apply-step-content">
                                <h3>面接</h3>
                                <p>入寮選考を希望する方は、見学・入寮選考書類の１〜５と400字以上（上限なし）の作文を面接までにご提出ください。在寮生が作文をもとに面接を行います。オンラインでの面接や、見学後その場での面接も可能です。</p>
                            </div>
                        </li>
                        <li className="apply-step">
                            <span className="apply-step-number" aria-hidden="true">04</span>
                            <div className="apply-step-content">
                                <h3>入寮意思の確認</h3>
                                <p>学校への入学・在籍が確定し、入寮を希望する場合は、新入寮確認書を提出してください。渓水寮を第一志望とし、入学・在籍が確定した場合の入寮を確約できる方は、合格発表前の面接時にも提出できます。確認書の提出をもって、入寮意思の確認とします。</p>
                                <p>早期募集：大学の合格発表後、個別に入寮意思を確認します。<br />一般募集：3月9日中に確認書を提出してください。</p>
                                <div className="apply-contact-actions">
                                    <Link href="/new-resident-confirmation/">新入寮確認書を確認する <span aria-hidden="true">↗</span></Link>
                                </div>
                            </div>
                        </li>
                        <li className="apply-step">
                            <span className="apply-step-number" aria-hidden="true">05</span>
                            <div className="apply-step-content">
                                <h3>選考結果</h3>
                                <p>面接と入寮意思の確認を踏まえて入寮者を決定し、結果をお知らせします。</p>
                                <p>早期募集：入寮意思の確認後、個別にお知らせします。<br />一般募集：3月10日にお知らせします。</p>
                            </div>
                        </li>
                    </ol>
                </section>
            </div>
        </Wrapper>
    )
}
