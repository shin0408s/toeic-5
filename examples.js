// 1行が1グループ（同じ品詞から選択肢を作る）
const EXAMPLES=[
`allocate|The board will ___ more money to advertising next year.|取締役会は来年、広告により多くの資金を割り当てる予定です。
approve|A manager must ___ all vacation requests.|すべての休暇申請はマネージャーが承認しなければなりません。
attach|Please ___ your résumé to the e-mail.|Eメールに履歴書を添付してください。
attend|All new employees must ___ the orientation.|新入社員は全員、オリエンテーションに出席しなければなりません。
commute|Many staff members ___ to the office by train.|多くの職員は電車で会社に通勤しています。
exceed|Baggage must not ___ 20 kilograms, or you will pay extra.|手荷物は20キログラムを超えてはならず、超えると追加料金がかかります。
postpone|We had to ___ the picnic until next week because of rain.|雨のため、ピクニックを来週に延期しなければなりませんでした。
purchase|You can ___ tickets online or at the box office.|チケットはオンラインまたは窓口で購入できます。
renew|Don't forget to ___ your passport before it expires.|期限が切れる前に、忘れずにパスポートを更新してください。
reimburse|The company will ___ you for your travel expenses.|会社が出張費を払い戻します。
renovate|The hotel will close for two months to ___ its lobby.|そのホテルはロビーを改装するため2か月間休業します。
resign|He plans to ___ from his job and start his own business.|彼は仕事を辞職して、自分の事業を始める予定です。
negotiate|We hope to ___ a lower price with the supplier.|私たちは納入業者と交渉して価格を下げたいと考えています。
install|A technician will come to ___ the new software.|技術者が新しいソフトウェアをインストールしに来ます。
inspect|Officials will ___ the factory for safety problems.|当局者が安全上の問題がないか工場を点検します。
hesitate|If you have any questions, do not ___ to contact us.|ご質問があれば、ためらわずにご連絡ください。
distribute|Volunteers will ___ flyers to people on the street.|ボランティアが通行人にチラシを配ります。
recruit|The firm visits universities to ___ new engineers.|その会社は新しい技術者を採用するために大学を訪問します。
confirm|Please call the hotel to ___ your reservation.|ホテルに電話して予約を確認してください。
enclose|I ___ a check with this letter.|この手紙に小切手を同封します。`,
`agenda|The first item on the meeting ___ is the budget.|会議の議題の最初の項目は予算です。
invoice|We sent the client an ___ for the work completed.|完了した作業の請求書を顧客に送りました。
receipt|Keep your ___ in case you want to return the item.|返品する場合に備えて、領収書を保管してください。
itinerary|Your travel ___ lists all flights and hotel stays.|旅程表にはすべての航空便と宿泊先が記載されています。
warranty|The printer is still under ___, so the repair is free.|プリンターはまだ保証期間内なので、修理は無料です。
deadline|The ___ for applications is Friday at 5 p.m.|応募の締め切りは金曜日の午後5時です。
venue|The hotel ballroom is the ___ for this year's banquet.|ホテルの大宴会場が今年の宴会の会場です。
warehouse|Extra stock is stored in a ___ near the port.|余分な在庫は港の近くの倉庫に保管されています。
applicant|Each ___ will be interviewed by two managers.|各応募者は2人のマネージャーの面接を受けます。
colleague|A ___ of mine in the sales team helped me with the report.|営業チームの同僚が報告書を手伝ってくれました。
beverage|A free ___ such as coffee or tea comes with lunch.|昼食にはコーヒーや紅茶などの無料の飲み物が付きます。
revenue|Strong online sales increased the company's annual ___.|オンライン販売が好調で、会社の年間収益が増えました。
merger|The ___ of the two banks created a much larger company.|2つの銀行の合併により、はるかに大きな会社ができました。
headquarters|The company moved its ___ from Osaka to Tokyo.|その会社は本社を大阪から東京へ移しました。
brochure|This ___ describes our tour packages with photos.|このパンフレットは当社のツアー商品を写真付きで紹介しています。
inquiry|Thank you for your ___ about our services.|当社のサービスについてお問い合わせいただきありがとうございます。
shipment|The ___ of parts will arrive on Tuesday.|部品の出荷品は火曜日に到着します。
vacancy|We have a job ___ in the accounting department.|経理部に欠員があります。
detour|Road construction forced drivers to take a ___.|道路工事のため、運転者は迂回しなければなりませんでした。
refund|The customer returned the shoes and asked for a full ___.|その客は靴を返品し、全額の払い戻しを求めました。`,
`confidential|These files are ___, so do not show them to anyone.|これらのファイルは機密なので、誰にも見せないでください。
mandatory|Attendance is ___; no one may skip the training.|出席は義務で、研修を欠席することはできません。
fragile|The box is marked ___ because it contains glassware.|ガラス製品が入っているため、箱には「壊れ物」と表示されています。
eligible|Only full-time staff are ___ for this benefit.|この福利厚生の対象は正社員のみです。
durable|This suitcase is very ___ and will last for years.|このスーツケースはとても丈夫で、何年も使えます。
flexible|Our ___ schedule lets you choose when to start work.|柔軟な勤務体系により、始業時間を選べます。
valid|Your ticket is ___ for three months from today.|チケットは本日から3か月間有効です。
overdue|The library book is two weeks ___.|その図書館の本は返却期限を2週間過ぎています。
reluctant|She was ___ to move because she liked her town.|彼女は町が気に入っていたので、引っ越しに気が進みませんでした。
proficient|Applicants should be ___ in both English and Japanese.|応募者は英語と日本語の両方に堪能であることが望まれます。
consecutive|It rained for five ___ days.|5日連続で雨が降りました。
tentative|The date is ___ and may still change.|日程は暫定で、変更の可能性があります。
courteous|Staff should always be ___ to customers.|スタッフは常に顧客に礼儀正しくあるべきです。
profitable|The new store became ___ and now earns money every month.|新店舗は黒字化し、今では毎月利益を上げています。
complimentary|Guests receive a ___ breakfast at no extra charge.|宿泊客には追加料金なしで無料の朝食が提供されます。`
];
