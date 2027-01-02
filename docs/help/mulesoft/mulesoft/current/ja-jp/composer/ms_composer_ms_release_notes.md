---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ec99ee1112a26ea974bd89dd13af420180ee3359f92bbcb58bacf80d145313b6
title: MuleSoft Composer リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer/ms_composer_ms_release_notes.md
canonical_url: https://docs.mulesoft.com/jp/composer/ms_composer_ms_release_notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef300ba46af0c37b2bcc67c734aa7b5139b79ec840905a8aa084049f9ebb2e93
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
# MuleSoft Composer リリースノート

MuleSoft Composer を使用すると、コネクテッドエクスペリエンスをすばやく構築できます。開発リソースがデータのロック解除、アプリケーションの統合、および真の顧客価値を作り出すビジネスプロセスの自動化を行うのを待機する必要はありません。

新しいバージョンがリリースされると自動的に使用できるようになります。新しいバージョンに移行するためにタスクを実行する必要はありません。

日付別の既知の問題と制限事項のリストは、​[「MuleSoft Composer の既知の問題と制限事項」](https://docs.mulesoft.com/jp/composer/ms_composer_ms_release_notes_ki)​を参照してください。

## [](#20240709)2024/07/09

### [](#修正された問題)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、Workday 接続が含まれるエラーハンドラーのあるフローをテストしても、[processing (処理中)] 状況のままになって、「​<code>Test failed because of external errors. Please try again. (外部エラーのためテストに失敗しました。もう一度お試しください。)</code>​」というエラーで誤って失敗したりすることがなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15239656</p></td>
</tr>
</tbody>
</table>

## [](#20240517)2024/05/17

### [](#修正された問題-2)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で在庫レコードのカスタム値の取得に失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15138793</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の ​<strong>[Get Records (レコードの取得)]</strong>​ アクションで、複数の選択リストが含まれる項目の値の​<code>内部 ID</code>​ が返されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15194262</p></td>
</tr>
</tbody>
</table>

## [](#20240321)2024/03/21

### [](#新機能)新機能

- コネクタアクションとトリガーの説明がそれぞれの名前の直下に表示されるようになりました。

## [](#20240315)2024/03/15

### [](#修正された問題-3)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンが期限切れになった後に、Salesforce Marketing Cloud Connector でアクセストークンが適切に更新されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14979479</p></td>
</tr>
</tbody>
</table>

## [](#20240311)2024/03/11

### [](#修正された問題-4)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、意図したとおりにコンポーザーの新しい接続を作成できるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15070963</p></td>
</tr>
</tbody>
</table>

## [](#20240228)2024/02/28

### [](#修正された問題-5)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft Dynamics 365 Business Central Connector で、接続の作成時に ​<code>[Invalid Connection (無効な接続)]</code>​ エラーで誤って失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14824218</p></td>
</tr>
</tbody>
</table>

## [](#20240226)2024/02/26

### [](#新機能-2)新機能

- ベータ機能を使用して、自動化とインテグレーションを強化できるようになりました。これにより、アクティブ化されたコンポーザーフローを信頼できる Salesforce 組織にパブリッシュできます。

## [](#20240109)2024/01/09

### [](#新機能-3)新機能

- 次のコネクタのトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。
    
    - Microsoft Dynamics 365 Business Central
    - Workday
    - Xero
        
        この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231214)2023/12/14

### [](#新機能-4)新機能

- 次のコネクタのトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。
    
    - MuleSoft RPA
    - Sage Intacct
    - SAP S/4HANA Cloud
    - ServiceNow
    - Slack
    - Snowflake
    - Zendesk
        
        この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。
- コンポーザーのシングルテナントの Anypoint Platform 組織で API 共有を使用できるようになりました。API 共有は、同じ Anypoint 組織の Exchange API アセットに制限されます。これにより、コンポーザーは接続をより多くのシステムに拡張したり、API 管理とガバナンスの両方をより詳細に制御したり、Anypoint Platform に組み込まれた複雑な API をコンシュームしたりできます。

## [](#20231206)2023/12/06

### [](#新機能-5)新機能

- 次のコネクタのトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。
    
    - Asana
    - Box
    - Gmail
    - Google Big Query
    - Google スプレッドシート
    - HubSpot
    - Jira
    - Marketo
    - Netsuite
        
        この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231201)2023/12/01

### [](#新機能-6)新機能

- QuickBooks Online Connector および Stripe Connector のトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231120)2023/11/20

### [](#新機能-7)新機能

- 新しいページ、​**\[Connections (接続)\]**​ がナビゲーションペインで使用できるようになりました。このページを使用すると、接続の表示、各接続を使用しているフローの確認、接続の削除、接続名の編集を簡単に行うことができます。

## [](#20231115)2023/11/15

### [](#新機能-8)新機能

- Salesforce Connector で Salesforce API v59.0 がサポートされるようになりました。

## [](#20231114)2023/11/14

### [](#新機能-9)新機能

- Salesforce Connector のトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231113)2023/11/13

### [](#新機能-10)新機能

- (テンプレート名、コネクタ名、テンプレートの説明で) テンプレートを検索し、(ユースケースカテゴリやコネクタで) テンプレートを絞り込むことができるようになりました。

## [](#20231031)2023/10/31

### [](#新機能-11)新機能

- 呼び出し可能フローの出力を選択するときに、​`List<Primitive>`​ および ​`List<Object>`​ データ型を使用できるようになりました。また、動的または静的リストマッピングを使用して、項目をリスト変数に追加したり、リスト変数の先頭に追加したりできるようになりました。

## [](#20231019)2023/10/19

### [](#新機能-12)新機能

- 変数を定義するときに、​`List<Primitive>`​ および ​`List<Object>`​ データ型を使用できるようになりました。また、動的または静的リストマッピングを使用して、項目を​`リスト`​変数に追加したり、リスト変数の先頭に追加したりできるようになりました。
- フロー内で ​`List<Object>`​ データピルをプリミティブリスト値にマップして、プリミティブリストを定義できるようになりました。
- 各ステップの接続を個別に変更する代わりに、(フローレベルで) すべてのステップの接続を変更できるようになりました。

## [](#20231013)2023/10/13

### [](#修正された問題-6)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime 4.5.0 をサポートするためのバックエンドの変更が HubSpot Connector に実装されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14224733</p></td>
</tr>
</tbody>
</table>

## [](#20231005)2023/10/05

### [](#修正された問題-7)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部のエンティティ種別のメタデータを取得したときに、SAP S/4HANA Cloud Connector で null エラーがスローされなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13568493、W-14194111</p></td>
</tr>
</tbody>
</table>

## [](#20231004)2023/10/04

### [](#新機能-13)新機能

- 先行入力を使用することで、​**カスタム式エディター**​で \[ \] を使用してプリミティブデータ型のリストを静的に作成できるようになりました (例: \[name1@gmail.com, name2@gmail.com\])。
- `joinBy`​ 関数の入力パラメーターとして、静的に作成されたリストを使用できるようになりました。

## [](#20231003)2023/10/03

### [](#修正された問題-8)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローでアクセストークンを更新できなかった場合にその問題について通知されるようになりました。​<strong>[Run History (実行履歴)]</strong>​ とメール通知 (オプトインしている場合) でエラーを確認できるようになりました。この修正された問題の利点を得るには、フローを再起動する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13628406</p></td>
</tr>
</tbody>
</table>

## [](#20230921)2023/09/21

### [](#新機能-14)新機能

- 選択リストマッピングがすべての文字列項目で有効になりました。選択リストマッピングを使用すると、あるアプリケーションのデータを別のアプリケーションで必要な対応するデータにマップできます。これにより、類似した項目で異なる値が含まれる 2 つのアプリケーションを接続し、それらの項目の値をアプリケーション間で調整できます。出力項目 (データピル) の可能な値が入力項目の可能な値にどのようにマップされるかを決定できます。フロー間でマッピングを再利用できます。
- 呼び出し可能コンポーザーフローの出力項目を指定できるようになりました。これにより、それらの出力項目が呼び出し可能コンポーザーフローをトリガーするシステムに応答ペイロードで返されます。

## [](#20230825)2023/08/25

### [](#修正された問題-9)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、Jira から Salesforce へのファイル転送が正常に機能するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13632302</p></td>
</tr>
</tbody>
</table>

## [](#20230817)2023/08/17

### [](#修正された問題-10)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、カスタムセグメントが有効になっていない NetSuite 組織を使用したときに ​<code>[Unable to retrieve custom Fields from Netsuite for customizationId customSegment (Netsuite から customizationId customSegment のカスタム項目を取得できません)]</code>​ メタデータエラーがスローされなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13896697</p></td>
</tr>
</tbody>
</table>

## [](#20230816)2023/08/16

### [](#修正された問題-11)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、オブジェクトまたは項目権限が削除されたときにエラーが表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13625323</p></td>
</tr>
</tbody>
</table>

## [](#20230807)2023/08/07

### [](#新機能-15)新機能

- **カスタム式エディター**​で、​`List<Primitive>`​ (​`List<String>`​ や ​`List<Number>`​ など) を更新したり、カンマおよび先行入力機能を使用して手動でリストを作成したりできるようになりました。リストをインラインで作成することはできませんが、そのデータ型の既存の ​`[List (リスト)]`​ データピルを選択してリストを作成できます。
- **カスタム式エディター**​で次の​`リスト`​関数を使用できるようなりました。
    
    - `joinBy`​: リストを 1 つの文字列値にマージし、指定された文字列をリストの各項目間の区切り文字として使用します。
    - `splitBy`​: 入力文字列の一部に一致する区切り文字列に基づいて、文字列を文字列のリストに分割します。

## [](#20230731)2023/07/31

### [](#新機能-16)新機能

- 外部システム (Flow Builder、フローオーケストレーション、別のコンポーザーフロー、Apex コールアウト、cURL コマンドなど) からコンポーザーフローを呼び出すことができるようになりました。この機能により、Salesforce 全体で深い相互運用性と統合された機能を実現できます。詳細は、​[「コンポーザーフローの呼び出し」](https://docs.mulesoft.com/jp/composer/ms_composer_invocable_flows)​を参照してください。

## [](#20230727)2023/07/27

### [](#新機能-17)新機能

- 接続を強化するために、OAuth 2.0 クライアントログイン情報を使用して MuleSoft RPA Connector へのコンポーザーの接続を作成できるようになりました。

## [](#20230714)2023/07/14

### [](#新機能-18)新機能

- Stripe Connector の ​**On New Refund**​ トリガーで次の項目が出力されるようになりました。
    
    - **Balance Transaction (残高トランザクション)**
    - **Payment Intent (支払インテント)**
    - **Charge ID (課金 ID)**

## [](#20230712)2023/07/12

### [](#修正された問題-12)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、メタデータ設計エラーがユーザーに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13587716</p></td>
</tr>
</tbody>
</table>

## [](#20230710)2023/07/10

### [](#新機能-19)新機能

- 検出性の向上のために、フロー内のステップでステップヘッダーの更新ボタンをクリックして、値プロバイダーや他の項目を更新できるようになりました。このボタンは、ステップの更新ボタンの上にマウスポインターを置いたときに表示されます。

## [](#20230703)2023/07/03

### [](#新機能-20)新機能

- **\[Flow Details (フローの詳細)\]**​ ページには、次の機能拡張が表示されます。
    
    - **\[Flow Details (フローの詳細)\]**​ ページの見出しに ​**\[Last Triggered (最終トリガー)\]**​ 項目が表示されるようになりました。この項目には、最後にフローがトリガーされた時間が表示されます。​**\[Flow Details (フローの詳細)\]**​ ページを更新すると、​**\[Last Triggered (最終トリガー)\]**​ 項目の値も更新されます。
    - **\[Run History (実行履歴)\]**​ セクションに ​**\[Reference ID (参照 ID)\]**​ 項目が表示されるようになりました。イベントトリガーでは、この項目の値は対応する ​**\[Record ID (レコード ID)\]**​ になります。スケジューラーによってトリガーされたイベントでは、実行インスタンスの ​**\[Execution ID (実行 ID)\]**​ の一意の値が作成されます。

### [](#修正された問題-13)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Connector で、​<strong>[RPA Process Execution Completed (RPA プロセス実行完了)]</strong>​ トリガーが数秒ごとに ​<code>[UNKNOWN ERROR (不明なエラー)]</code>​ メッセージで失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13697777</p></td>
</tr>
</tbody>
</table>

## [](#20230628)2023/06/28

### [](#修正された問題-14)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Connector で、接続例外が発生した場合、​<strong>[RPA Process Execution Completed (RPA プロセス実行完了)]</strong>​ トリガーが再接続されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13280827</p></td>
</tr>
</tbody>
</table>

## [](#20230627)2023/06/27

### [](#新機能-21)新機能

- 変数をフローの一時ストレージとして定義し、データピルとして使用できるようになりました。変数を定義することで、特定のユースケース (計算を集計して値を保存するなど) を実行できます。フロー内でローカルに変数を定義し、そのフロー内の任意の場所で使用します。

## [](#20230626)2023/06/26

### [](#修正された問題-15)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、問題が発生することなくカスタム項目がプロジェクトに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13498207</p></td>
</tr>
</tbody>
</table>

## [](#20230621)2023/06/21

### [](#修正された問題-16)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、必要な日時項目が正常に表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13606652</p></td>
</tr>
</tbody>
</table>

## [](#20230620)2023/06/20

### [](#新機能-22)新機能

- **カスタム式エディター**​で先行入力がサポートされるようになりました。​**カスタム式エディター**​で算術演算子を入力したり、Enter キー、Tab キー、またはマウスと先行入力を使用して選択したりできます。演算子タブを切り替えて、リストから算術演算子を手動で選択する必要はなくなりました。

## [](#20230615)2023/06/15

### [](#新機能-23)新機能

- エラーハンドラーが正式リリースされました。この機能を使用して、フローの特定のステップの接続エラーやロジックエラーを監視し、発生したエラーを処理するためのロジックを指定できます。

## [](#20230613)2023/06/13

### [](#修正された問題-17)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、条件の値にアポストロフィーが含まれていても ​<strong>[Get records (レコードを取得)]</strong>​ アクションでエラーがスローされなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13192901</p></td>
</tr>
</tbody>
</table>

## [](#20230608)2023/06/08

### [](#修正された問題-18)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、カスタム項目が意図どおりに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13552619</p></td>
</tr>
</tbody>
</table>

## [](#20230606)2023/06/06

### [](#修正された問題-19)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>fromStringToDateTime</strong>​ 関数は、意図したとおりにタイムゾーンを保持するようになりました。アクティブなフローは、非アクティブ化されたときにこの変更が適用されます。非アクティブなフローではエラーが表示されるため、数式の形式パラメーターを手動で ​<code>uuuu-MM-dd’T’HH:mm:ssz</code>​ に変更する必要があります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13488568</p></td>
</tr>
</tbody>
</table>

## [](#20230603)2023/06/03

### [](#修正された問題-20)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​RETURN_AUTHORIZATION​ レコードタイプのカスタム項目が意図どおりに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13484699</p></td>
</tr>
</tbody>
</table>

## [](#20230531)2023/05/31

### [](#新機能-24)新機能

- 新しいシステムである SAP S/4HANA Cloud に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

### [](#修正された問題-21)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">QuickBooks Connector には、入力パラメーターの強化された実装 (入力パラメーターが指定されていないか ​<code>null</code>​ の場合のマッピングの改善など) が含まれるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13280661</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、カスタム項目が意図どおりに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13222742、W-13304252、W-13481333</p></td>
</tr>
</tbody>
</table>

## [](#20230525)2023/05/25

### [](#新機能-25)新機能

- トリガーまたはアクションを追加するときに、​**\[System Action (システムアクション)\]**​ ウィンドウと ​**\[System Event (システムイベント)\]**​ ウィンドウの新しい検索バーを使用して、フローで使用するコネクタまたは共有 API の特定の名前を入力できるようになりました。

## [](#20230524)2023/05/24

### [](#修正された問題-22)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sage Intacct Connector の、​<strong>[New or Updated Customer (新規または更新済み顧客)]</strong>​ トリガーで、正しいウォーターマーク時間パターンが使用され、要求処理時のエラーが防止されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13119901</p></td>
</tr>
</tbody>
</table>

## [](#20230517)2023/05/17

### [](#修正された問題-23)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、無効な組織サイト URL がある場合の例外メッセージがより明確になりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13143023</p></td>
</tr>
</tbody>
</table>

## [](#20230512)2023/05/12

### [](#修正された問題-24)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、カスタムメタデータオブジェクトは意図したとおりに、​<strong>Create new record</strong>​、​<strong>Update record</strong>​、および ​<strong>Create or update record</strong>​ アクションのメタデータキーとして表示されなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13182376</p></td>
</tr>
</tbody>
</table>

## [](#20230509)2023/05/09

### [](#修正された問題-25)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sage Connector は、セッションタイムアウトが発生した場合に自動的に再接続するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13003862</p></td>
</tr>
</tbody>
</table>

## [](#20230508)2023/05/08

### [](#新機能-26)新機能

- Salesforce Connector および NetSuite Connector の ​**Get records**​ アクションで、新しいオプション ​**\[Only the first record (最初のレコードのみ)\]**​ が有効になりました。このオプションを使用すると、検索条件で一意の識別子を使用して単一レコードを返すことができます。選択されている場合、​**Get records**​ アクションは、選択された条件を満たすすべてのレコードを検索し、リスト内の条件を満たす最初のレコードを返します。

## [](#20230505)2023/05/05

### [](#修正された問題-26)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">タイムアウトによるメタデータの読み込みエラーを解決するために、NetSuite Connector の API からメタデータを取得する要求が最適化されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12411817</p></td>
</tr>
</tbody>
</table>

## [](#20230503)2023/05/03

### [](#新機能-27)新機能

- Jira Connector の接続を作成するときに、省略可能な新しい項目 ​**\[Organization Site URL (組織サイト URL)\]**​ が表示されます。​**\[Organization Site URL (組織サイト URL)\]**​ 項目では、接続する Sandbox または本番環境を含む Jira 組織の URL を入力できます。

## [](#20230425)2023/04/25

### [](#修正された問題-27)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Snowflake Connector は、無効な特殊文字をチェックすることでアカウント名を検証するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12598991</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<strong>Get Records</strong>​ アクションは ​<strong>OTHER_CHARGE_SALE_ITEM</strong>​ レコードタイプを適切にサポートするようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13001785</p></td>
</tr>
</tbody>
</table>

## [](#20230420)2023/04/20

### [](#修正された問題-28)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Connector のエラーメッセージは、より正確なエラー種別が表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12483461</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">REST Consumer Connector の ​<strong>[Operation Values (操作値)]</strong>​ 項目に値を入力するときに、値が必要であることを示すエラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12648223</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rest Consumer Connector は、API 共有の使用中に ​<strong>[Client Secret (クライアントシークレット)]</strong>​ および ​<strong>[Client ID (クライアント ID)]</strong>​ 項目に指定された値を適切に認識するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12601570</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-4-月-17-日)2023 年 4 月 17 日

### [](#新機能-28)新機能

- エラーハンドラー (ベータ) を使用できるようになりました。この機能を使用して、フローの特定のステップの接続エラーやロジックエラーを監視し、発生したエラーを処理するためのロジックを指定できます。

## [](#2023-年-4-月-12-日)2023 年 4 月 12 日

### [](#新機能-29)新機能

- **カスタム式エディター**​は、次の ​`string`​ 関数をサポートするようになりました。
    
    - `emptyString`
    - `substring`

### [](#修正された問題-29)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">QuickBooks Online Connector で、カスタム項目を指定しなかった場合の未知の記述の例外は発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12724854</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-4-月-11-日)2023 年 4 月 11 日

### [](#修正された問題-30)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector で、​<strong>[Create or Update Invoice (請求書の作成または更新)]</strong>​ オブジェクトがテスト時にトリガーされなかった問題が修復されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12670939</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-4-月-4-日)2023 年 4 月 4 日

### [](#修正された問題-31)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、​<strong>[Type (種別)]</strong>​ 項目に空白スペースが含まれていても、​<strong>[Get issues (問題を取得)]</strong>​ アクションは意図したとおりに機能するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12760964</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-4-月-3-日)2023 年 4 月 3 日

### [](#新機能-30)新機能

- 次のアクションが Slack Connector で使用できるようになりました。
    
    - **Add users to channel (チャネルへのユーザーの追加)**
    - **Create channel (チャネルの作成)**
    - **Send direct message to multiple users (ダイレクトメッセージをユーザーに送信)**

## [](#2023-年-3-月-28-日)2023 年 3 月 28 日

### [](#新機能-31)新機能

- コネクタの更新やバグ修正によってフローが中断された場合には、これらの更新について説明するメールが届き、フローエラーを回避するためにどのフローを停止して再アクティブ化する必要があるのかが示されるようになりました。

## [](#2023-年-3-月-24-日)2023 年 3 月 24 日

### [](#新機能-32)新機能

- NetSuite Connector で、ログオン時刻のメタデータが各レコードに登録されるようになりました。
- NetSuite Connector で、​**\[File (ファイル)\]**​ オブジェクトオブジェクトのメタデータが ​**\[Create Actions (アクションの作成)\]**​ レコードで使用できるようになりました。

### [](#修正された問題-32)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<strong>[Get Records (レコードの取得)]</strong>​ アクションが ​<strong>LOT_NUMBERED_ASSEMBLY_ITEM</strong>​ レコードタイプに対して間違ったレコードを返さなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12473442</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で​<strong>USER_ERROR​: Invalid log in attempt (不正なログイン試行)</strong>​ エラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12619973</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の書き込み操作時に ​<strong>[Name (名前)]</strong>​ 項目が表示されなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12428757</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の ​<strong>[Get Records (レコードの取得)]</strong>​ アクションの ​<strong>[Type (種別)]</strong>​ ドロップダウンで ​<strong>NETSUITE_SOAP_FAULT</strong>​ エラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12572300</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<strong>com.sun.xml.internal.stream.events.EndElementEvent</strong>​ エラー応答の解析エラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12573323</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-3-月-23-日)2023 年 3 月 23 日

### [](#新機能-33)新機能

- 以前は、式をサポートするブール項目がテキスト項目または選択リストとして表示されていました。式をサポートするすべてのブール項目は、テキスト項目と選択リストの両方をサポートするハイブリッド項目として表示されるようになりました。また、テキスト項目に ​`true`​ または ​`false`​ と手動で入力すると、大文字または小文字のどちらで入力したかには関係なく、対応するドロップダウン値がその項目で自動的に選択されます。
- 項目のデータ型アイコンにマウスポインターを置くと、情報ツールチップが表示されるようになりました。

## [](#2023-年-3-月-22-日)2023 年 3 月 22 日

### [](#新機能-34)新機能

- 新しいシステムである Google BigQuery に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2023-年-3-月-13-日)2023 年 3 月 13 日

### [](#新機能-35)新機能

- レンチアイコンをクリックして ​**\[Import (インポート)\]**​ を選択することで、フローを JSON ファイルとしてインポートできるようになりました。フローのインポート機能は進行中のベータです。

## [](#2023-年-3-月-9-日)2023 年 3 月 9 日

### [](#新機能-36)新機能

- Salesforce Connector で、​**\[Run History (実行履歴)\]**​ ページに詳細なエラーログ情報が表示され、より効果的なトラブルシューティングが可能になりました。新しいエラーログには、エラーが発生した日時、エラーの説明、フロー内のエラー発生場所が含まれます。

## [](#2023-年-3-月-2-日)2023 年 3 月 2 日

### [](#修正された問題-33)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、パラメーターの ​<code>project</code>​ 項目のコンテンツがデータプロバイダー間で一致しない場合に発生していた問題を修復しました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12270412</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-27-日)2023 年 2 月 27 日

### [](#新機能-37)新機能

- コンポーザーのコネクタが項目のデフォルト値をサポートしている場合は、コンポーザー UI にその値が選択された状態で表示されるようになりました。ただし、ユーザーはデフォルト値を変更できます。

## [](#2023-年-2-月-21-日)2023 年 2 月 21 日

### [](#新機能-38)新機能

- **「Composer Administrator (コンポーザー管理者)」**​権限を使用できるようになりました。システム管理者は、コンポーザーをインストールした後で、次の権限をユーザーに割り当てることができます。
    
    - **「Composer Administrator (コンポーザー管理者)」**​権限では、​**\[Settings (設定)\]**​ ページにアクセスして、メール設定や API 共有を管理できます。
    - **「Composer User (コンポーザーユーザー)」**​権限では、フローの作成と管理など、コンポーザー機能全体にアクセスできます。
- **「Composer Administrator (Composer 管理者)」**​権限セットを持つユーザーが ​**\[Settings (設定)\]**​ ページを使用できるようになりました。このページでは、メール通知設定を表示および編集できます。

### [](#修正された問題-34)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタム項目を指定しなかった場合に発生することがあった null ポインター例外を修復しました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12572592</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-17-日)2023 年 2 月 17 日

### [](#新機能-39)新機能

- Gmail Connector の ​**\[On New Email (新規メール)\]**​ トリガーと ​**\[Send email (メールの送信)\]**​ アクションで添付ファイルをサポートするようになりました。
- **\[Get Attachments (添付ファイルを取得)\]**​ アクションが Gmail Connector で使用できるようになりました。

### [](#修正された問題-35)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zendesk Connector で、Zendesk API に準拠して外部 ID 値が数値ではなく文字列として表されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12360287</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-15-日)2023 年 2 月 15 日

### [](#修正された問題-36)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tableau Connector で、報告されたセキュリティの脆弱性に対処するために、ネイティブライブラリがアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11453219</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-13-日)2023 年 2 月 13 日

### [](#修正された問題-37)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP Connector で、トップレベル配列が API 仕様エンドポイントで定義されている場合に、正しいペイロードが送信されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12373559</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-8-日)2023 年 2 月 8 日

### [](#修正された問題-38)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローを開くと、​<strong>[If/Else Blocks (If/Else ブロック)]</strong>​ と ​<strong>[For Each Loops (各ループ)]</strong>​ 以外のすべてのステップが折りたたまれ、ナビゲート可能なフローの概要が表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12515426</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-7-日)2023 年 2 月 7 日

### [](#修正された問題-39)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Rest Consumer Connector で、トップレベル配列が API 仕様エンドポイントで定義されている場合に、正しいペイロードが送信されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12373559</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-2-月-6-日)2023 年 2 月 6 日

### [](#新機能-40)新機能

- 新しいシステムである Sage Intacct に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2023-年-2-月-3-日)2023 年 2 月 3 日

### [](#新機能-41)新機能

- Microsoft Dynamics 365 Business Central Connector で、以下の機能が強化されました。
    
    - **\[Create Sales Order (販売注文の作成)\]**​ アクションでは、販売注文オブジェクト内で販売注文明細行のリストを作成できるようになりました。
    - **\[Update Sales Order (販売注文の更新)\]**​ アクションでは、販売注文オブジェクトに加えて販売注文明細行のリストも更新できるようになりました。
    - **\[Get Sales Orders (販売注文の取得)\]**​ アクションでは、絞り込んだ販売注文リストに対応する販売注文明細行を取得できるようになりました。
    - **\[On New or Updated Sales Order (新規または更新済み販売注文)\]**​ トリガーでは、新規または更新済みの販売注文に加えて、新規または更新済みの販売注文明細行もチェックするようになりました。
    - 会社の ​**\[Display Name (表示名)\]**​ を使用すると、​**\[Display Name (表示名)\]**​ には、​**\[Company Name (会社名)\]**​ ではなく ​**\[Company ID (会社 ID)\]**​ ドロップダウンの値が表示されるようになりました。

## [](#2023-年-2-月-1-日)2023 年 2 月 1 日

### [](#修正された問題-40)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、​<code>labels</code>​ プロパティのメタデータ出力が、空オブジェクトの配列ではなく文字列の配列を返すようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11899482</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、​<strong>[Retrieve attachment (添付ファイルの取得)]</strong>​ アクションが Jira エンドポイントから返された詳細なエラーメッセージを表示するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12282452</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-1-月-30-日)2023 年 1 月 30 日

### [](#新機能-42)新機能

- Quickbooks Online Connector が、アクションとトリガーのカスタム項目をサポートするようになりました。
- 次のアクションが Quickbooks Online Connector で使用できるようになりました。
    
    - **Create Estimate (見積の作成)**
    - **Get Estimate (見積の取得)**
    - **Update Estimate (見積の更新)**
- 次のトリガーが Quickbooks Online Connector で使用できるようになりました。
    
    - **On New Estimate (新規見積)**
    - **On New or Updated Record (新規または更新済みレコード)**

## [](#2023-年-1-月-26-日)2023 年 1 月 26 日

### [](#修正された問題-41)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、メタデータ読み込みログが強化されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12412287、W-12244102</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、レコードのカスタムセグメントが意図どおりに表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12244102</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-1-月-20-日)2023 年 1 月 20 日

### [](#新機能-43)新機能

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - BILLING\_SCHEDULE
    - CLASSIFICATION
    - GIFT\_CERTIFICATE\_ITEM
    - INVENTORY\_ADJUSTMENT
    - ITEM\_RECEIPT
    - LOT\_NUMBERED\_ASSEMBLY\_ITEM
    - OTHER\_CHARGE\_PURCHASE\_ITEM
    - OTHER\_CHARGE\_RESALE\_ITEM
    - OTHER\_CHARGE\_SALE\_ITEM
    - SERIALIZED\_ASSEMBLY\_ITEM
    - SERIALIZED\_INVENTORY\_ITEM
    - TRANSFER\_ORDER

## [](#2023-年-1-月-16-日)2023 年 1 月 16 日

### [](#新機能-44)新機能

- Snowflake Connector で、​**\[Select Rows (行の選択)\]**​ アクションに強化されたサンプルデータの解決が含まれるようになりました。

## [](#2023-年-1-月-13-日)2023 年 1 月 13 日

### [](#新機能-45)新機能

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - ITEM\_FULFILLMENT
    - ITEM\_GROUP
    - KIT\_ITEM

### [](#修正された問題-42)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<code>NullFieldsList</code>​ がメタデータに含まれなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12029245</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、レコードを作成または更新する場合に ​<strong>[External ID (外部 ID)]</strong>​ が表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11951099</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、警告が存在する場合にエラーが上書きされなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12165594</p></td>
</tr>
</tbody>
</table>

## [](#2023-年-1-月-12-日)2023 年 1 月 12 日

### [](#新機能-46)新機能

- HTTP Connector で、項目に対して次のページネーション種別がサポートされるようになりました。​**Offset (オフセット)**​。

## [](#2023-年-1-月-11-日)2023 年 1 月 11 日

### [](#新機能-47)新機能

- ServiceNow Connector で東京リリースがサポートされるようになりました。

## [](#2022-年-12-月-23-日)2022 年 12 月 23 日

### [](#修正された問題-43)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で OAuth 2.0 接続を使用しているときに、​<strong>Upload file</strong>​ および ​<strong>Download file</strong>​ アクションで ​<code>NullPointerException</code>​ が誤ってスローされることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12236769</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-15-日)2022 年 12 月 15 日

### [](#新機能-48)新機能

- **\[On New Message (新規メッセージ)\]**​ トリガーが再び Slack Connector に使用できるようになりました。トリガーには次の機能強化が加えられています。
    
    - **\[Created (作成済み)\]**​ 項目で日付ピッカーがサポートされるようになりました。
    - **\[Limit (制限)\]**​ 項目では数値のみがサポートされるようになりました。
    - **\[Limit (制限)\]**​ 項目のデフォルト値が ​`100`​ になりました。
    - トリガーから返されるメッセージが時刻の昇順に表示されるようになりました。
- Slack Connector で、​**\[Conversation ID (会話 ID)\]**​ 項目の名前が ​**\[Conversation Name (会話名)\]**​ に変更されました。さらに、この項目がドロップダウンでもサポートされるようになりました。

## [](#2022-年-12-月-14-日)2022 年 12 月 14 日

### [](#新機能-49)新機能

- 値が null または空の可能性があるスコープでデータピルを使用しようとすると、ユーザーに警告するメッセージが表示されるようになりました。

## [](#2022-年-12-月-13-日)2022 年 12 月 13 日

### [](#新機能-50)新機能

- Salesforce Connector で、API が ​`ApiFault`​ エラーを返したときに、コンポーザーのログに拡張されたエラーコードとメッセージが含まれるようになりました。

### [](#修正された問題-44)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、​<strong>New/Updated Record</strong>​ トリガーはすべて適切なタイムスタンプのメッセージを取得するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12176039</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、作業負荷の高いシナリオで突然切断されることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12035222</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、報告されたセキュリティの脆弱性に対処するために、componentorg.apache.commons ライブラリがバージョン 1.10.0 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11913979</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、報告されたセキュリティの脆弱性に対処するために、org.springframework ライブラリがバージョン 5.3.20 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12150392</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、トリガーと ​<strong>Get records</strong>​ アクションでブールパラメーターの ​<code>isTrue</code>​ および ​<code>isFalse</code>​ 演算子がサポートされるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11752116</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、​<strong>Delete record</strong>​ アクションが「​<code>Retrieving metadata for the step failed. Try saving and refreshing the page. (ステップのメタデータの取得に失敗しました。ページを保存して更新してみてください)</code>​」というエラーを誤ってスローすることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12211471</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、ウォーターマークが適切に使用されていない場合に、トリガーでデータが失われる可能性がなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12128874</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、報告されたセキュリティの脆弱性に対処するために、com.fasterxml.jackson.core ライブラリがバージョン 2.14.1 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11933499</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、報告されたセキュリティの脆弱性に対処するために、org.apache.commons-text ライブラリがバージョン 1.10.0 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12004679</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-12-日)2022 年 12 月 12 日

### [](#修正された問題-45)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zendesk Connector で、報告されたセキュリティの脆弱性に対処するために、com.fasterxml.jackson.core ライブラリがバージョン 2.13.4.1 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11933496</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zendesk Connector で、CloudHub にデプロイされているときに Zendesk トリガーが長時間アイドル状態になっても、接続は切断されなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12040415</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-12-月-7-日)2022 年 12 月 7 日

### [](#修正された問題-46)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">以前は、非アクティブ化されたフローが再度アクティブ化された場合、そのフローは、フローが非アクティブ化されている間に発生したイベントを誤って取得していました。フローが非アクティブ化されると、そのフローのオブジェクトストアデータが消去され、再アクティベーション時にそのフローが最初から開始されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12120985</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-29-日)2022 年 11 月 29 日

### [](#新機能-51)新機能

- HTTP Connector で、OAuth 2.0 認証コード許可接続プロバイダーは ​**Token Exchange (トークンエクスチェンジ)**​、​**Token Refresh (トークン更新)**​、​**Token Revoke (トークン取り消し)**​ のカスタムリクエストヘッダーを設定する機能をサポートするようになりました。
    
    Fortnox や QuickBooks などの一部のシステムでは、OAuth ダンス中にリクエストヘッダーとしてログイン情報を送信する必要があります。カスタムリクエストヘッダーで、HTTP Connector を使用してこれらのシステムに接続できるようになりました。

## [](#2022-年-11-月-21-日)2022 年 11 月 21 日

### [](#新機能-52)新機能

- 組織内のすべてのフローを表示および管理する権限をすべてのユーザーが持つようになりました。

## [](#2022-年-11-月-17-日)2022 年 11 月 17 日

### [](#新機能-53)新機能

- エラーが発生したときに、​**\[Run History (実行履歴)\]**​ ページにステップ名、ステップ番号、コネクタタイプ、エラーメッセージが表示されるようになり、フロー内の問題をトラブルシューティングできるようになりました。

### [](#修正された問題-47)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、同じカスタムリスト項目が 1 つのレコード内の複数の項目間にある場合、マッピングが適切に機能するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12041041</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-8-日)2022 年 11 月 8 日

### [](#新機能-54)新機能

- Marketo と Snowflake の 2 つの新しいシステムに接続できるようになりました。

各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2022-年-11-月-3-日)2022 年 11 月 3 日

### [](#新機能-55)新機能

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - DEPARTMENT
    - LOCATION
    - PRICE\_LEVEL
    - SUBSIDIARY
- HTTP Connector で、OAuth2 認証コード接続プロバイダーの接続テストが有効になりました。

### [](#修正された問題-48)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、報告されたセキュリティの脆弱性に対処するために、Jackson Databind ライブラリがバージョン 2.13.4.2 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11963381</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira に接続するときに、エラーが発生した場合に HTTP Connector がエラーメッセージを取得するようになりました。以前は、エラーは Jira ログにのみ記録されていました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11816468</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopify に接続するときに、HTTP Connector フローテストが無期限に実行されエラーが返されることはなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11821763、W-11819981</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-11-月-1-日)2022 年 11 月 1 日

### [](#修正された問題-49)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Slack Connector で、​<strong>On New Message</strong>​ トリガーが無効になり、使用できなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11972430</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-31-日)2022 年 10 月 31 日

### [](#新機能-56)新機能

- テンプレートから新しいフローを作成できるようになりました。このリリースには、次のテンプレートのサポートが含まれています。
    
    - Create Or Update Jira Issue for Associated Change Request in Salesforce (Salesforce の関連付けられた変更要求に対する Jira の課題を作成または更新)
    - Create Or Update Jira Issue for Associated Work Plan in Salesforce (Salesforce の関連付けられた作業プランに対する Jira の課題を作成または更新)
    - Create Or Update Jira Issue for Associated Work Step in Salesforce (Salesforce の関連付けられた作業ステップに対する Jira の課題を作成または更新)
    - Create Change Request in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の変更要求を作成)
    - Update Change Request in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の変更要求を更新)
    - Create Work Plan in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業プランを作成)
    - Update Work Plan in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業プランを更新)
    - Create Work Step in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業ステップを作成)
    - Update Work Step in Salesforce for Associated Jira Issue (関連付けられた Jira の課題に対する Salesforce の作業ステップを更新)
    - Create or Update Incident and Asset for Associated ServiceNow Incident (関連付けられた ServiceNow インシデントに対するインシデントとアセットを作成または更新)
    - Create or Update ServiceNow Incident for Associated Incident in Salesforce (Salesforce の関連付けられたインシデントに対する ServiceNow インシデントを作成または更新)
    - Create Configuration Item for Associated Incident Asset in Salesforce (Salesforce の関連付けられたインシデントアセットに対する設定項目を作成)
    - Create or Update Netsuite Credit Memo for Associated Posted Credit Memo in Salesforce (Salesforce の関連付けられた転記済みクレジットメモに対する Netsuite クレジットメモを作成または更新)
    - Create or Update Netsuite Customer for Associated Account in Salesforce (Salesforce の関連付けられた取引先に対する NetSuite 顧客を作成または更新)
    - Create or Update Netsuite Customer Payment for Associated Processed Payment in Salesforce (Salesforce の関連付けられた処理済み支払に対する Netsuite 顧客支払を作成または更新)
    - Create or Update NetSuite Inventory Item for Associated Active Product in Salesforce (Salesforce の関連付けられたアクティブな商品に対する NetSuite 在庫品目を作成または更新)
    - Create or Update Netsuite Invoice for Associated Posted Invoice in Salesforce (Salesforce の関連付けられた転記済み請求書に対する Netsuite 請求書を作成または更新)
    - Create or Update Netsuite Sales Order for Associated Activated Order in Salesforce (Salesforce の関連付けられたアクティブ化済み注文に対する Netsuite 販売注文を作成または更新)
    
    テンプレートは、フローをビルドするために活用できるパターンです。すべてのステップと項目のマッピングは事前に定義されているため、テンプレートを選択し、使用されるさまざまなコネクタの不足情報 (接続シークレットなど) を入力して、後でカスタマイズ可能なフローを作成できます。テンプレートは事前ビルド済みのフローであるため、アクセスに対する壁が低く、フローをアクティブ化するまでの時間が短縮されるだけでなく、フローのベストプラクティスも含まれています。
- MuleSoft Anypoint Platform ユーザーは、MuleSoft Composer フローでのコンシューム用に Anypoint Platform で管理されている外部で利用可能な API をビジネスユーザーと共有できるようになりました。この機能強化により、標準のコネクタ以外も含むインテグレーションが可能になります。
- コンポーザーフロー内からデータピルを使用して、項目入力としてバイナリファイルを転送できるようになりました。たとえば、Salesforce インスタンス間でファイルの同期を維持する場合、​**Download file**​ アクションと ​**Upload file**​ アクションを使用して、あるインスタンスからバイナリファイルコンテンツをダウンロードし、後でその同じファイルコンテンツを別のインスタンスにアップロードできます。
- MuleSoft Automation を促進するために、MuleSoft Composer のサブスクリプション価格設定方法が再評価されました。この機能強化を有効にするために、新しいメニュー ​**\[Usage Summary (利用状況概要)\]**​ がナビゲーションペインに追加されました。​**\[Usage Summary (利用状況概要)\]**​ ページでは、組織のフローごとに毎月のタスクとクレジットの利用状況を確認できます。
- 次の新規アクションが Jira Connector で使用できるようになりました。
    
    - **Create project**
    - **Get project**
    - **Update project**
    - **List attachments**
    - **Upload attachments**
    - **Get attachments**
- 次のトリガーが Jira Connector で使用できるようになりました。
    
    - **Issue updated with Custom Fields**​ は、​**Issue with Custom Fields was updated or created**​ に名前が変更されました
    - **Issue updated with Standard Fields only**​ は、​**Issue with Standard Fields only was updated or created**​ に名前が変更されました

### [](#修正された問題-50)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、結果の絞り込みが削除され、項目が選択されているときにテストは失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11510054</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、ドロップダウンに表示される Jira プロジェクトの数は制限されていました。すべての Jira プロジェクトがドロップダウンで取得されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11912169</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-27-日)2022 年 10 月 27 日

### [](#新機能-57)新機能

- アクションを作成するときの条件ステートメントや If/Else ステートメントで、​`and`​、​`or`​、​`not`​ などのカスタムロジックを追加できるようになりました。
- RPA Connector で、RPA プロセスを呼び出さずに、サンプルデータを使用して RPA プロセスをテストできるようになりました。
- RPA Connector で、RPA 組織に接続済みで ​**\[RPA Process (RPA プロセス)\]**​ 項目のドロップダウンにプロセスが表示されない場合、​**\[Create an invokable run config from MuleSoft RPA (MuleSoft RPA から呼び出し可能な実行設定を作成)\]**​ ボタンをクリックして、RPA 組織に直接接続してプロセスを表示できるようになりました。
- RPA Connector で、​**\[RPA Process (RPA プロセス)\]**​ ドロップダウンを選択すると、表示される値が ​**<カテゴリ> / <プロセス名>**​ 形式でリストされるようになりました。例: **Claims (クレーム) / Check for updates (更新の確認)**​。

## [](#2022-年-10-月-26-日)2022 年 10 月 26 日

### [](#新機能-58)新機能

- 次の新規トリガーが HubSpot Connector で使用できるようになりました。
    
    - **On New Records**
    - **On New or Updated Record**
- HubSpot Connector で、ツールチップが更新され、トリガーとアクションの両方が改善されました。
- Stripe Connector で、​**Find Customer**​ アクションは動的メタデータをサポートするようになりました。

### [](#修正された問題-51)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stripe Connector で、​<code>componentcom.fasterxml.jackson.core : jackson-databind : 2.13.2.2</code>​ で見つかったセキュリティの脆弱性が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11853409</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-20-日)2022 年 10 月 20 日

### [](#新機能-59)新機能

- Workday Connector で、​**On New or Updated Records**​ トリガーと ​**Get Worker Details ID**​ アクションで Workday API からの複雑なオブジェクトの配列値を有効にする次の項目を ​**WORKER**​ オブジェクトで使用できるようになりました。
    
    - **Email Addresses (メールアドレス)**
    - **Job Addresses (勤務先住所)**
    - **Persona Addresses (ペルソナ住所)**
    - **Supervisor Organization Chain (スーパーバイザー組織チェーン)**

## [](#2022-年-10-月-17-日)2022 年 10 月 17 日

### [](#修正された問題-52)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector で、​<strong>Get Issue in Jira</strong>​ アクションの不要な ​<strong>[Select Fields (項目を選択)]</strong>​ ボタンが削除されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11649482</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-13-日)2022 年 10 月 13 日

### [](#新機能-60)新機能

- レンチアイコンをクリックして ​**\[Export (エクスポート)\]**​ を選択することで、フローを JSON ファイルとしてエクスポートして、トラブルシューティングの目的でフローをサポートと共有できるようになりました。

## [](#2022-年-10-月-12-日)2022 年 10 月 12 日

### [](#新機能-61)新機能

- for each ループで選択した文字列のリストをループする場合、ループ内の複数のカードで 1 つの文字列値を使用できるようになりました。
- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - PARTNER
    - LEAD
    - PROSPECT

## [](#2022-年-10-月-10-日)2022 年 10 月 10 日

### [](#新機能-62)新機能

- RPA Connector で、JSON インジェクションを防ぐために JSON サニタイザーが実装されました。

## [](#2022-年-10-月-7-日)2022 年 10 月 7 日

### [](#修正された問題-53)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーザーの ​<strong>[Run History (実行履歴)]</strong>​ ページにエラーが不必要に表示され、期限切れのアクセストークンに関するメール通知が送信される問題が修正されました。このエラーは表示されず、メールは送信されないようになりました。この修正を実装するには、フローを無効にしてから再度アクティブ化します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11649482</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-10-月-6-日)2022 年 10 月 6 日

### [](#修正された問題-54)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">MUnit テスト中に ​<code>InterruptedException</code>​ が発生していた Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10887516</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーのない最初の列に値が含まれている場合に、​<strong>Create row</strong>​ アクションが正しく機能しない Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10933097</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Sheets Connector で、com.fasterxml.jackson.core ライブラリがバージョン 2.13.4 にアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11719209</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-9-月-29-日)2022 年 9 月 29 日

### [](#新機能-63)新機能

- HTTP Connector での認証用の OAuth 2.0 認証コード許可で、認証ヘッダーの ​**\[Authorization Header Name (認証ヘッダー名)\]**​、​**\[Authorization Header Value Prefix (認証ヘッダー値プレフィックス)\]**​、および ​**\[Authorization Header Custom Value Prefix (認証ヘッダーカスタム値プレフィックス)\]**​ 項目のカスタマイズがサポートされるようになりました。

## [](#2022-年-9-月-9-日)2022 年 9 月 9 日

### [](#新機能-64)新機能

- HTTP Connector で、認証用の OAuth 2.0 認証コード許可がサポートされるようになりました。

### [](#修正された問題-55)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector の ​<strong>Get Records</strong>​ アクションで CURRENCY および ​CURRENCY_RATE​ オブジェクトが機能しない問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11722063</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-9-月-6-日)2022 年 9 月 6 日

### [](#新機能-65)新機能

- コンポーザーフロー内からデータピルを使用して、項目入力としてバイナリファイルを転送できるようになりました。たとえば、Box インスタンス間でファイルの同期を維持する場合、あるインスタンスからバイナリファイルコンテンツをダウンロードし、後でその同じファイルコンテンツを別のインスタンスにアップロードできます。
- HTTP Connector で報告されたセキュリティの脆弱性に対処するために、​`jackson.databind`​ ライブラリがバージョン 2.13.4 にアップグレードされました。

### [](#修正された問題-56)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OCS 接続でテスト接続が更新をトリガーしなかった HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11469764</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shopify からの OAuth 2.0 更新トークンが無効であった HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11437322</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エスケープシーケンス (復帰の ​<code>\r</code>​ など) を含む項目が正しく解析されない HTTP Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11072611</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ネストされた項目である配列の場合でも、サンプルデータ出力が複数のレコードを返す Quickbooks Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11388800</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-31-日)2022 年 8 月 31 日

### [](#新機能-66)新機能

- \[Pick from List (リストから選択)\] をサポートするアクションの項目で選択リストマッピングが有効になりました。選択リストマッピングを使用すると、あるアプリケーションのデータを別のアプリケーションで必要な対応するデータにマップできます。これにより、類似した項目で異なる値が含まれる 2 つのアプリケーションを接続し、それらの項目の値をアプリケーション間で調整できます。出力項目 (データピル) の可能な値が入力項目の可能な値にどのようにマップされるかを決定できます。フロー間でマッピングを再利用できます。

## [](#2022-年-8-月-29-日)2022 年 8 月 29 日

### [](#新機能-67)新機能

- 新しいシステムである Microsoft Dynamics 365 Business Central を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。
- データピル検索が使用できるようになりました。この機能を使用して、特定のデータピルがフローで使用されている場所を確認できます。

## [](#2022-年-8-月-19-日)2022 年 8 月 19 日

### [](#修正された問題-57)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、大規模なテーブルでのタイムアウトを回避するために ​<strong>[Read Timeout (読み取りタイムアウト)]</strong>​ 項目が 5 ～ 15 秒ごとに更新される。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11601586</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-8-日)2022 年 8 月 8 日

### [](#新機能-68)新機能

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - SERVICE\_RESALE\_ITEM
    - TIME\_SHEET
    - TIME\_BILL

### [](#修正された問題-58)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector で、​<code>[Account ID (アカウント ID)]</code>​ 項目で小文字の値が使用されている接続が失敗しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11469671</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-8-月-3-日)2022 年 8 月 3 日

### [](#新機能-69)新機能

- 新しいシステムである MuleSoft Robotic Process Automation (RPA) を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2022-年-8-月-2-日)2022 年 8 月 2 日

### [](#新機能-70)新機能

- Salesforce Connector で、トリガーの条件を指定できるようになりました。

### [](#修正された問題-59)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示ラベルが ServiceNow Connector で正しく大文字化されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10575461</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-7-月-29-日)2022 年 7 月 29 日

### [](#新機能-71)新機能

- **On New Message**​ トリガーが Slack Connector に使用できるようになりました。
- 新しいシステムである Salesforce Marketing Cloud Connector を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2022-年-7-月-28-日)2022 年 7 月 28 日

### [](#新機能-72)新機能

- 新しいシステムである HubSpot を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。
- コンポーザーの必須項目がアスタリスク (\*) で示されるようになりました。以前は、コンポーザーで項目を追加するときに、省略可能な項目のみがモーダルに表示されていました。現在は、次のようになっています。
    
    - 親項目を選択または選択解除した際に、必須の子項目があると、デフォルトでこれらの子項目も選択または選択解除されます。
    - 項目を選択または選択解除した際に、必須の親項目があると、デフォルトでこれらの親項目も選択または選択解除されます。
    - 省略可能な項目を選択すると、タイプする必須項目 (1 つ以上の親項目を含む) も選択されます。  
        必須項目を削除するには、モーダル内で選択解除しなければなりません。
- HTTP Connector でページ分割された要求がサポートされるようになりました。オブジェクトのコレクションをリモートシステムから取得するときに、ページ分割された要求を使用してすべてのデータページが返されるようにします。
- スケジューラーに基づくフローでスケジューラーの現在および過去のタイムスタンプにアクセスできるようになりました。
- NetSuite Connector で過剰な再試行がサポートされるようになり、同時実行制限エラーが防止されます。

## [](#2022-年-7-月-27-日)2022 年 7 月 27 日

### [](#新機能-73)新機能

- 次のオブジェクトが NetSuite Connector で使用できるようになりました。
    
    - 通貨
    - Currency Rate (通貨レート)
    - ロット番号が付いた在庫品目
        
        オブジェクトはすべて大文字で表示され、アンダースコアが付けられます。

## [](#2022-年-7-月-13-日)2022 年 7 月 13 日

### [](#新機能-74)新機能

- 接続を削除すると、選択した接続を使用しているアクティブなフローと非アクティブなフローのリストが表示されるようになりました。このリストを使用して、接続の状況に応じて、異なる操作を実行します。
    
    - どのフローでも使用されていない場合、接続を削除できます。
    - 非アクティブなフローで使用されている場合、この接続を使用している非アクティブなフローの名前と数が記載されたリストが表示されます。この接続を削除すると、リストに記載されたフローの影響します。非アクティブなフローを再び開いた場合は、新しい接続を選択する必要があります。
    - アクティブなフローと非アクティブなフローで使用されている場合、この接続を使用しているアクティブなフローと非アクティブなフローの名前、数、状況が記載されたリストが表示されます。接続を削除することを選択すると、再度の確認が表示されます。接続を削除する前に、コンポーザーで最初にフローの停止が試みられます。

## [](#2022-年-6-月-28-日)2022 年 6 月 28 日

### [](#新機能-75)新機能

- NetSuite Connector と Salesforce Connector で、空の項目値はデフォルトで無視されます。空の値をクリアするには、​`[Clear on Null Values (null 値でクリア)]`​ オプションを選択できるようになりました。

## [](#2022-年-6-月-21-日)2022 年 6 月 21 日

### [](#新機能-76)新機能

- MuleSoft Composer と Anypoint Platform の両方を使用している組織は \[Access Management (アクセス管理)\] を使用して 2 つの組織を接続できるようになりました。

## [](#2022-年-6-月-6-日)2022 年 6 月 6 日

### [](#修正された問題-60)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、ユーザーが ​<code>Performance_Management</code>​ サービスにアクセスできない場合でも接続検証に成功するようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11193505</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Spring Framework ライブラリを ​<code>org.springframework:spring-context:5.3.18</code>​ から ​<code>org.springframework:spring-context:5.3.20</code>​ にアップグレードすることで、Workday Connector の報告されていたセキュリティの脆弱性が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11195299</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-31-日)2022 年 5 月 31 日

### [](#新機能-77)新機能

- NetSuite Connector で、空の項目値はデフォルトで無視されます。空の値をクリアするには、​`[Clear on Null Values (null 値でクリア)]`​ オプションを選択できるようになりました。

## [](#2022-年-5-月-20-日)2022 年 5 月 20 日

### [](#修正された問題-61)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Description (説明)]</strong>​ 項目に空白値があると無効な入力エラーが返される Jira Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11107531</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-17-日)2022 年 5 月 17 日

### [](#修正された問題-62)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プレーンテキスト文字列のマークアップをクリーンアップすると null ポインター例外が発生する Slack Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11031313</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-11-日)2022 年 5 月 11 日

### [](#修正された問題-63)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、WebService でアクセスできるすべてのテーブルのメタデータが自動的に読み込まれるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10919969</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、連動関係のセキュリティの脆弱性にパッチ (​<code>org.springframework : spring-beans : 5.3.17</code>​) が適用されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10981860</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ServiceNow Connector で、連動関係のセキュリティの脆弱性にパッチ (​<code>org.springframework : spring-context : 5.2.7.RELEASE</code>​) が適用されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11001899</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-5-月-5-日)2022 年 5 月 5 日

### [](#新機能-78)新機能

- 次のオブジェクトが NetSuite Connector で使用できるようになりました。
    
    - Service Item for Sale
    - Service Item for Purchase
    - Return Authorization

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">オブジェクトは、すべて大文字で表示され、アンダースコアが付きます。</td></tr></tbody></table>

### [](#修正された問題-64)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カスタムオブジェクトを選択するために以前に変更されたトリガーを使用する場合に NetSuite Connector で発生する null ポインター例外の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10995359</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-29-日)2022 年 4 月 29 日

### [](#新機能-79)新機能

- Workday 財務管理サービスを有効にするために次のアクションが Workday Connector に追加されました。
    
    - **Create Object**
    - **Update Object**
    - **Get Object**

### [](#修正された問題-65)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">file (ファイル) データ型の値が含まれる項目を絞り込むことができない Workday Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574439 COCN-667</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector で、​<strong>Job Requisition</strong>​ アクションを編集するときに ​<strong>[Position Time Type (役職時間種別)]</strong>​ 項目をリストとして選択するか、データピルとして設定できるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574489 COCN-605</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の API から汎用エラーメッセージが返されるときに、コンポーザーに有益なエラーメッセージが表示されるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574413 COCN-705</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の検証エラーメッセージがより具体的なコンテンツになるように改善されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574467 COCN-632</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workday Connector の ​<strong>Create Worker</strong>​ アクションで ​<strong>[Position Title (肩書)]</strong>​、​<strong>[Supervisory Organization (監督組織)]</strong>​、​<strong>[Location (場所)]</strong>​ 項目が省略可能になりました。ただし、​<strong>Position</strong>​ オブジェクトで ​<strong>[Location (場所)]</strong>​ 値が設定されていない場合、​<strong>[Location (場所)]</strong>​ 項目は必須です。この項目がないと、Create Worker API 操作に失敗します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574483 COCN-612</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Jira Connector でページネーションが有効になり、​<strong>Create issue with custom fields</strong>​ アクションを使用するときに ​<strong>[Reporter (報告者)]</strong>​ および ​<strong>[Assignee (割り当て先)]</strong>​ 項目ですべての割り当て可能なユーザーをフェッチできるようになりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10934109</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-28-日)2022 年 4 月 28 日

### [](#新機能-80)新機能

- 新しいシステムである HTTP を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。
- 複数の ID プロバイダー (IDP) を追加して、組織でシングルサインオン (SSO) を有効にできるようになりました。次の ID プロバイダーを使用できるようになりました。
    
    - OpenID Connect IDP
    - SAML 2.0 ID

## [](#2022-年-4-月-26-日)2022 年 4 月 26 日

### [](#新機能-81)新機能

- 有効になっていると、15 分ごとまたはフローの実行時に実行をチェックします。フローが失敗すると、コンポーザーはフローのオーナーにメールを送信します。

### [](#修正された問題-66)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JIRA Connector で、引用符が含まれる文字列値を ​<strong>[Description (説明)]</strong>​ 項目に入力しても、無効な JSON 解析要求が発生しないくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11037529</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-22-日)2022 年 4 月 22 日

### [](#新機能-82)新機能

- Google スプレッドシートおよび Slack Connector で、特定のトリガー、アクション、項目にマウスポインターを置いて、アプリケーション内コンテキストヘルプを表示できるようになりました。

## [](#2022-年-4-月-18-日)2022 年 4 月 18 日

### [](#新機能-83)新機能

- **カスタム式エディター**​で、数式を使用してデータ型を変換し、正確に書式設定できるようになりました。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Custom Expression Editor (カスタム式エディター)]</strong>​ で ​<strong>[fromDateToTime]</strong>​ または ​<strong>[fromStringToDateTime]</strong>​ 関数を使用すると、返される値が 1 日ずれる。たとえば、「​<code>04/27/2022 T00:00:00Z</code>​」と入力すると、返される値が ​<code>4/26/2022 5:00:00 PM</code>​ になる。</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-12-日)2022 年 4 月 12 日

### [](#修正された問題-67)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Update Job Requisition</strong>​ アクションの ​<strong>[Currency (通貨)]</strong>​ および ​<strong>[Pay Plan (支払プラン)]</strong>​ 項目の値がアルファベット順に並び替えられない Workday Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10663753</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-4-月-4-日)2022 年 4 月 4 日

### [](#新機能-84)新機能

- 新しいシステムである Google カレンダーを接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

## [](#2022-年-3-月-31-日)2022 年 3 月 31 日

### [](#新機能-85)新機能

- 新しいシステムである Gmail を接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer/ms_composer_reference)​を参照してください。

### [](#修正された問題-68)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Create Row</strong>​ アクションの空のリスト項目に関する Google Sheets Connector のエラーメッセージが更新されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10574328</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘッダーのない列にヘッダーのある次の列のヘッダーが正しく割り当てられない Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10899109</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-28-日)2022 年 3 月 28 日

### [](#新機能-86)新機能

- 次のオブジェクトが NetSuite Connector で使用できるようになりました。
    
    - Vendor
    - Vendor Bill
    - Purchase Order

## [](#2022-年-3-月-23-日)2022 年 3 月 23 日

### [](#新機能-87)新機能

- Xero Connector で ​**On New or Update Invoice**​ トリガーおよび ​**Get Invoices**​ アクションを使用できるようになりました。

## [](#2022-年-3-月-22-日)2022 年 3 月 22 日

### [](#新機能-88)新機能

- コンポーザーで​**カスタム式エディター**​を使用して式を作成し、関数を適用できるようになりました。このリリースでは、基本的な算術演算子と関数 (string、date、number など) がサポートされています。

### [](#修正された問題-69)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">項目値にスペースが含まれているとフロートリガーがアクティブ化されない Jira Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10830185、W-10824255</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-14-日)2022 年 3 月 14 日

### [](#修正された問題-70)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デフォルト値が設定されていないブール項目が含まれているオブジェクトでメタデータが返されない Salesforce Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10808550</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-9-日)2022 年 3 月 9 日

### [](#修正された問題-71)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクセストークンを削除した後に ​<strong>[Session Management (セッション管理)]</strong>​ ページで残りのアクセストークンが更新されない Salesforce Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10718676</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-3-月-2-日)2022 年 3 月 2 日

### [](#新機能-89)新機能

- Zendesk Connector で ​**Get Organization by ID**​ アクションを使用できるようになりました。このアクションは、指定された ID 検索条件に基づいて組織を返します。

## [](#2022-年-2-月-21-日)2022 年 2 月 21 日

### [](#修正された問題-72)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Type of Record (レコードタイプ)]</strong>​ 項目が ​<code>NON_INVENTORY_SALE_ITEM</code>​ に設定されているトリガーで他のレコードタイプのデータが返される NetSuite Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10674134</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-2-月-7-日)2022 年 2 月 7 日

### [](#新機能-90)新機能

- Stripe Connector の ​**Create Product**​ アクションで ​**\[Images (画像)\]**​ 項目が使用できるようになりました。この項目では、アクションに追加される最大 8 個の画像の URL をアタッチできます。
- QuickBooks Connector の ​**Create Invoice**​ アクションで次の項目が使用できるようになりました。
    
    - **Transaction Tax Code (トランザクション税コード)**
    - **Item Tax Code (品目税コード)**

## [](#2022-年-1-月-27-日)2022 年 1 月 27 日

### [](#新機能-91)新機能

- 日時ピッカーを使用できるようになりました。データ型が ​`date`​ (日付) または ​`time`​ (時刻) の項目で ​**\[Pick from Calendar (カレンダーから選択)\]**​ または ​**\[Search Data Pills (データピルを検索)\]**​ を実行できるようになりました。デフォルトでは、日時ピッカーはブラウザーで設定されたタイムゾーンを使用します。
- **\[Flow Details (フローの詳細)\]**​ ページの ​**\[Created on (作成日)\]**​ および ​**\[Last Modified (最終更新日)\]**​ の日付がブラウザーで設定されたタイムゾーンで表示されるようになりました。
- エラーが発生したときにエラーに関する追加情報がある場合、エラーメッセージの ​**\[More details (詳細)\]**​ リンクをクリックできます。​**\[Error (エラー)\]**​ ウィンドウの情報を使用して、問題をトラブルシューティングしたり、​**\[Trace ID (トレース ID)\]**​ をコピーしてサポートに提供したりできます。​**\[Contact MuleSoft Support Team (MuleSoft サポートチームに問い合わせる)\]**​ ボタンをクリックしてサポートに直接問い合わせることもできます。

## [](#2022-年-1-月-25-日)2022 年 1 月 25 日

### [](#修正された問題-73)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Sheets Connector の ​<strong>Update row</strong>​ アクションでデータピルが ​<strong>[Row number (行番号)]</strong>​ 項目の入力として受け入れられません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-910</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-19-日)2022 年 1 月 19 日

### [](#修正された問題-74)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-873</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-13-日)2022 年 1 月 13 日

### [](#修正された問題-75)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-894</p></td>
</tr>
</tbody>
</table>

## [](#2022-年-1-月-7-日)2022 年 1 月 7 日

### [](#新機能-92)新機能

- MuleSoft Composer で \[​`list of strings`​ (文字列のリスト)\] データピルがサポートされるようになりました。文字、日付、ブール、数値を項目に入力できるようになりました。一致する文字列のリストがドロップダウンで返されます。

## [](#2022-年-1-月-5-日)2022 年 1 月 5 日

### [](#修正された問題-76)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite Connector のメタデータの解決が失敗し、空のエラーメッセージが表示される問題が修正されました。このエラーが発生しなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-875</p></td>
</tr>
</tbody>
</table>

## [](#20211221)2021/12/21

### [](#修正された問題-77)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタとコンポーザー間の接続を確立するときにエラーが表示される Asana Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-12452</p></td>
</tr>
</tbody>
</table>

## [](#20211216)2021/12/16

### [](#新機能-93)新機能

- Google Sheets Connector で Create/Update Row アクション使用するときに複数のデータ行を転送できるようになりました。

### [](#修正された問題-78)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">これまで、Google Sheets Connector では、Google スプレッドシートがトリガーである場合、割り当てられたデータ型 (​<code>int</code>​ (整数) や ​` <code>​bool</code> (ブール)) に関係なく、すべての出力項目が ​<code>text</code>​ (テキスト) として返されていました。そのため、アクションでトリガーデータピルをテキスト以外の項目にマップしようとすると、エラーが発生していました。現在、トリガー項目で元のデータ型が保持されるようになり、後続のアクションで適切にマップできます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-227701、COCN-575</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スペースが含まれるドキュメントのメタデータが失敗する Google Sheets Connector の問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-742</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ライブラリの連動関係がアップグレードされました。</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#20211209)2021/12/09

### [](#修正された問題-79)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector のメタデータページネーションの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1106</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector の ​<strong>Get contact by ID</strong>​ および ​<strong>Search contacts</strong>​ アクションのサンプルデータ要求が失敗する問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1044</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero API の対応する項目名に合わせて Xero Connector の項目表示ラベルが修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1043</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Xero Connector の項目表示ラベルが修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CSCA-1040</p></td>
</tr>
</tbody>
</table>

## [](#20211202)2021/12/02

### [](#新機能-94)新機能

- NetSuite Connector で ​**\[Job (ジョブ)\]**​ レコードタイプがサポートされるようになりました。
- NetSuite Connector で ​**Update Record**​ アクションの ​**\[ID Type (ID 種別)\]**​ 項目の ​**\[External (外部)\]**​ 値がサポートされるようになりました。
- NetSuite Connector で ​**Delete Record**​ アクションの ​**\[ID Type (ID 種別)\]**​ 値がサポートされるようになりました。
- NetSuite Connector で ​**\[Assembly Item (アセンブリ項目)\]**​ レコードタイプがサポートされるようになりました。
- Jira Connector のすべての操作の入力項目でスペースがサポートされるようになりました。
- Jira Connector のアクションで \[​`Comment`​ (コメント)\] 項目がサポートされるようになりました。

### [](#修正された問題-80)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">一部のメタデータサブカテゴリが空の場合、フローでメタデータが更新されることがあります。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23496</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">空の値が含まれるカスタム項目を処理するときの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-23068</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">NetSuite XML 要求で runServerSuiteScriptAndTriggerWorkflows フラグが必要なくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22758</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">日時カスタム項目を処理するときの問題が修正されました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-735</p></td>
</tr>
</tbody>
</table>

## [](#20211123)2021/11/23

### [](#修正された問題-81)修正された問題

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で For Each ブロックをフローコントロールに追加するときに、For Each ブロックにオブジェクト API 参照名ではなくオブジェクト表示ラベル名が表示されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">COCN-745</p></td>
</tr>
</tbody>
</table>

## [](#20211105)2021/11/05

### [](#新機能-95)新機能

MuleSoft Composer が正式リリースされました。

## [](#関連リソース)関連リソース

- [Salesforce ヘルプセンター](https://help.salesforce.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)