// q: [設問, 正解, 誤答, 誤答, 誤答, 解説]
const READINGS=[
{scene:'メール',title:'社内メール：オフィス改装',text:`To: All Staff
From: Karen Mills, Office Manager
Date: March 3
Subject: Third-floor renovation

The third floor will be renovated from March 10 to March 21. During this period, the Sales Department will work in Conference Rooms A and B on the second floor. Meetings normally held in those rooms should be moved to the cafeteria annex, which can be reserved through the front desk.

Sales staff are asked to pack their documents into the boxes provided by 5 P.M. on March 7. Computers will be moved by the IT team over the weekend, so please do not disconnect them yourselves.`,q:[
['What is the purpose of the e-mail?','To explain arrangements during construction work','To announce a new sales manager','To ask for bids on a renovation','To report a computer problem','件名と第1段落から、改装中の対応を知らせるメールです。'],
['Where will the Sales Department work from March 10?','In conference rooms','In the cafeteria annex','At the front desk','On the third floor','第1段落：2階の会議室AとBで勤務します。'],
['What are Sales staff asked NOT to do?','Disconnect their computers','Pack their documents','Reserve a room','Work on the weekend','最終文：コンピューターは自分で取り外さないよう指示されています。']]},
{scene:'広告',title:'広告：スポーツジム',text:`Riverside Fitness — Spring Membership Offer

Join between April 1 and April 30 and pay no enrollment fee (regularly $50). Monthly membership is $40 and includes use of the gym and pool. Group classes are available for an additional $15 per month.

Members who sign a twelve-month contract will also receive a free sports bag. Visit our front desk with a photo ID to register. Online registration is not available for this offer.`,q:[
['What is being waived in April?','The enrollment fee','The monthly fee','The class fee','The contract fee','waive（免除する）。入会金50ドルが無料です。'],
['How much would a member pay per month to use the pool and take group classes?','$55','$40','$50','$65','会費40ドル＋クラス15ドル＝55ドルです。'],
['How can someone register for the offer?','By visiting in person','By completing an online form','By calling the gym','By sending an e-mail','受付に身分証を持参します。オンライン登録は対象外です。']]},
{scene:'お知らせ',title:'お知らせと返信：研修日の変更',text:`NOTICE
The customer service workshop scheduled for Tuesday, June 4, has been moved to Thursday, June 6, because the instructor's flight was canceled. The time (1–4 P.M.) and location (Room 205) remain the same. Employees who cannot attend on the new date should e-mail Daniel Ortiz by May 31.

E-MAIL
From: Mina Sato
To: Daniel Ortiz

Daniel, I will be visiting a client in Kobe on the new date. Is there another session I could join? I was really looking forward to this training.`,q:[
['Why was the workshop rescheduled?','A flight was canceled.','A room was unavailable.','A client changed plans.','Too few people signed up.','講師の航空便が欠航になりました。'],
['What can be inferred about Ms. Sato?','She cannot attend on June 6.','She is the instructor.','She works in Room 205.','She missed the May 31 deadline.','新しい日（6月6日）は神戸で顧客を訪問します。'],
['What does Ms. Sato ask about?','An alternative session','A travel refund','The location of the workshop','The name of the instructor','「参加できる別の回はあるか」と尋ねています。']]},
{scene:'メール',title:'納品の遅れ',text:`From: Brightline Office Supply
To: Kenji Mori
Subject: Order #4821

Dear Mr. Mori,
Thank you for your order of 20 office chairs. Unfortunately, only 12 are currently in stock. We will ship those on Monday, and the remaining 8 will follow on September 18. To apologize for the delay, we will not charge you for delivery. If you would rather cancel the 8 chairs, please reply by Friday.`,q:[
['Why was the e-mail sent?','To report a partial delay','To advertise new chairs','To request a payment','To confirm a cancellation','在庫が足りず、一部の納品が遅れると知らせています。'],
['How many chairs will be shipped on Monday?','12','8','18','20','在庫のある12脚が月曜日に発送されます。'],
['What is Mr. Mori offered?','Free delivery','A discount on chairs','An extra chair','A store coupon','お詫びとして配送料が無料になります。'],
['What should Mr. Mori do to cancel?','Reply by Friday','Call on Monday','Visit the store','Wait until September 18','金曜日までに返信します。']]},
{scene:'広告',title:'求人：ホテルの受付',text:`Harbor View Hotel is seeking a full-time front desk clerk. Duties include greeting guests, handling reservations, and answering telephone calls. Applicants must be able to work weekends. At least one year of customer service experience is required; the ability to speak a second language is preferred but not necessary. Send your résumé to jobs@harborview.example by November 15. Interviews will be held in early December.`,q:[
['What position is advertised?','Front desk clerk','Hotel manager','Chef','Tour guide','フロント係の募集です。'],
['What is a requirement?','Customer service experience','A second language','A university degree','A driver’s license','1年以上の接客経験が必須です。第二言語は歓迎条件です。'],
['What is mentioned as a duty?','Handling reservations','Cleaning rooms','Preparing meals','Driving guests','予約対応が職務に含まれます。'],
['When will interviews take place?','In early December','In early November','On November 15','At the end of the year','面接は12月上旬です。']]},
{scene:'お知らせ',title:'駐車場の工事',text:`Attention Tenants of Maple Tower

The underground parking garage will be closed for repainting from Saturday, July 12, through Monday, July 14. All vehicles must be removed by 9 P.M. on Friday, July 11. During the closure, tenants may park free of charge at the Elm Street lot by showing their building ID. Bicycle parking near the main entrance will not be affected.`,q:[
['Why will the garage be closed?','It will be repainted.','It will be enlarged.','Its lights will be replaced.','It will be inspected.','塗り直し（repainting）のためです。'],
['By when must vehicles be removed?','Friday evening','Saturday morning','Monday evening','Sunday night','7月11日（金）午後9時までです。'],
['How can tenants park free at Elm Street?','By showing a building ID','By paying in advance','By calling the manager','By using a coupon','建物のIDを提示します。']]},
{scene:'記事',title:'地元企業の拡大',text:`MILLTOWN — Green Leaf Bakery, which opened as a small family shop eight years ago, announced yesterday that it will open a second location near Central Station in May. Owner Ana Ruiz said the new shop will include a café with seating for 30 people. The company plans to hire 15 employees and will hold a job fair on March 20. The original shop will close for one week in April so that staff can train together.`,q:[
['What is the article mainly about?','A business expansion','A station renovation','A bakery closing permanently','A cooking contest','2号店の出店についての記事です。'],
['What will the new location have?','A café area','A parking garage','A cooking school','A flower shop','30席のカフェを併設します。'],
['What will happen on March 20?','A job fair','A grand opening','A staff training','A sale','採用説明会が開かれます。'],
['Why will the original shop close in April?','For staff training','For repairs','For a holiday','For moving','スタッフが一緒に研修するためです。']]},
{scene:'記事',title:'バス路線の変更',text:`The City Transit Office will introduce a new bus route, Line 9, on October 1. It will connect the airport with the university and run every 20 minutes. To operate the new line, the city will reduce service on Line 4, which has had few riders since the subway extension opened last year. Residents can comment on the plan at a public meeting on September 8.`,q:[
['What will Line 9 connect?','The airport and the university','The station and city hall','The subway and a mall','The university and a hospital','空港と大学を結びます。'],
['How often will Line 9 buses run?','Every 20 minutes','Every 9 minutes','Every 30 minutes','Once an hour','20分間隔です。'],
['Why will Line 4 service be reduced?','It has few riders.','Its road is closed.','Its buses are old.','Fares have risen.','地下鉄の延伸以降、利用者が少ないためです。']]},
{scene:'チャット',title:'会議の準備',text:`Liam (9:02): The projector in Room 3 isn't working, and our client arrives at 10.
Noor (9:03): Room 5 is free until noon. I just checked.
Liam (9:04): Great. Can you book it?
Noor (9:05): Done. I'll put a sign on Room 3.
Liam (9:06): Thanks. I'll move the handouts and order the coffee.`,q:[
['What problem does Liam report?','Equipment is not working.','A client canceled.','Handouts are missing.','Coffee was not delivered.','会議室3のプロジェクターが故障しています。'],
['What does Noor do?','Reserves another room','Repairs the projector','Calls the client','Prints handouts','会議室5を予約しました。'],
['At 9:05, what does Noor mean by “Done”?','She has booked Room 5.','She has finished the handouts.','The meeting has ended.','The projector is fixed.','予約の依頼に対する「完了」です。']]},
{scene:'チャット',title:'出張の手配',text:`Eva (2:15): Our flight to Singapore was moved from 11 A.M. to 8 A.M.
Raj (2:16): Then we can't take the first train. It gets to the airport at 7:30.
Eva (2:17): Right. Should we stay at the airport hotel the night before?
Raj (2:18): Good idea. I'll ask accounting whether it's covered.
Eva (2:19): I'll check room availability in the meantime.`,q:[
['What has changed?','A departure time','A destination','A hotel price','A meeting place','出発が午前11時から8時になりました。'],
['Why is the first train a problem?','It arrives too late.','It is fully booked.','It has been canceled.','It costs too much.','到着が7時半では8時の便に間に合いません。'],
['What will Raj do?','Contact accounting','Book the flight','Check room availability','Buy train tickets','費用が出るか経理に確認します。']]}
];
