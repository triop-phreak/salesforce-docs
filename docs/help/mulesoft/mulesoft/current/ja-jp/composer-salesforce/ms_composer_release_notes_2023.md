---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e14edeb2a630c8b1fb16dd59d763e69e08c270fa6f5563cb9fd11e94b8ce3e8d
title: MuleSoft Composer for Salesforce のリリースノート - 2023
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_release_notes_2023.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_2023
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc0125000d188386cc8100b37fcda4f2c006df18ba3b22c8f4cd06d376dd82a6
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# MuleSoft Composer for Salesforce のリリースノート - 2023

MuleSoft Composer for Salesforce を使用して、コネクテッドエクスペリエンスをすばやくビルドします。開発リソースがデータのロック解除、アプリケーションの統合、および真の顧客価値を作り出すビジネスプロセスの自動化を行うのを待機する必要はありません。

新しいバージョンがリリースされると自動的に使用できるようになります。新しいバージョンに移行するためにタスクを実行する必要はありません。

日付別の既知の問題のリストについては、​[「MuleSoft Composer for Salesforce の既知の問題と制限事項」](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_release_notes_ki)​を参照してください。

## [](#20231206)2023/12/06

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- QuickBooks Online Connector および Stripe Connector のトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231115)2023/11/15

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector で Salesforce API v59.0 がサポートされるようになりました。

## [](#20231114)2023/11/14

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector のトリガーで ​**\[Polling Frequency (ポーリング頻度)\]**​ 項目が必須になりました。この項目により、アクティブなフローのレコードの変更を検索するためにコンポーザーが基盤となるシステム API に対して要求を実行する頻度を選択できます。

## [](#20231113)2023/11/13

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- (テンプレート名、コネクタ名、テンプレートの説明で) テンプレートを検索し、(ユースケースカテゴリやコネクタで) テンプレートを絞り込むことができるようになりました。

## [](#20231031)2023/10/31

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 呼び出し可能フローの出力を選択するときに、​`List<Primitive>`​ および ​`List<Object>`​ データ型を使用できるようになりました。また、動的または静的リストマッピングを使用して、項目をリスト変数に追加したり、リスト変数の先頭に追加したりできるようになりました。

## [](#20231019)2023/10/19

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 変数を定義するときに、​`List<Primitive>`​ および ​`List<Object>`​ データ型を使用できるようになりました。また、動的または静的リストマッピングを使用して、項目を​`リスト`​変数に追加したり、リスト変数の先頭に追加したりできるようになりました。
- フロー内で ​`List<Object>`​ データピルをプリミティブリスト値にマップして、プリミティブリストを定義できるようになりました。
- 各ステップの接続を個別に変更する代わりに、(フローレベルで) すべてのステップの接続を変更できるようになりました。

## [](#20231013)2023/10/13

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 先行入力を使用することで、​**カスタム式エディター**​で \[ \] を使用してプリミティブデータ型のリストを静的に作成できるようになりました (例: \[name1@gmail.com, name2@gmail.com\])。
- `joinBy`​ 関数の入力パラメーターとして、静的に作成されたリストを使用できるようになりました。

## [](#20231003)2023/10/03

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 選択リストマッピングがすべての文字列項目で有効になりました。選択リストマッピングを使用すると、あるアプリケーションのデータを別のアプリケーションで必要な対応するデータにマップできます。これにより、類似した項目で異なる値が含まれる 2 つのアプリケーションを接続し、それらの項目の値をアプリケーション間で調整できます。出力項目 (データピル) の可能な値が入力項目の可能な値にどのようにマップされるかを決定できます。フロー間でマッピングを再利用できます。
- 呼び出し可能コンポーザーフローの出力項目を指定できるようになりました。これにより、それらの出力項目が呼び出し可能コンポーザーフローをトリガーするシステムに応答ペイロードで返されます。

## [](#20230825)2023/08/25

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **カスタム式エディター**​で、​`List<Primitive>`​ (​`List<String>`​ や ​`List<Number>`​ など) を更新したり、カンマおよび先行入力機能を使用して手動でリストを作成したりできるようになりました。リストをインラインで作成することはできませんが、そのデータ型の既存の ​`[List (リスト)]`​ データピルを選択してリストを作成できます。
- **カスタム式エディター**​で次の​`リスト`​関数を使用できるようなりました。
    
    - `joinBy`​: リストを 1 つの文字列値にマージし、指定された文字列をリストの各項目間の区切り文字として使用します。
    - `splitBy`​: 入力文字列の一部に一致する区切り文字列に基づいて、文字列を文字列のリストに分割します。

## [](#20230731)2023/07/31

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 外部システム (Flow Builder、フローオーケストレーション、別のコンポーザーフロー、Apex コールアウト、cURL コマンドなど) からコンポーザーフローを呼び出すことができるようになりました。この機能により、Salesforce 全体で深い相互運用性と統合された機能を実現できます。詳細は、​[「コンポーザーフローの呼び出し」](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_invocable_flows)​を参照してください。

## [](#20230727)2023/07/27

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 接続を強化するために、OAuth 2.0 クライアントログイン情報を使用して MuleSoft RPA Connector へのコンポーザーの接続を作成できるようになりました。

## [](#20230714)2023/07/14

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Stripe Connector の ​**On New Refund**​ トリガーで次の項目が出力されるようになりました。
    
    - **Balance Transaction (残高トランザクション)**
    - **Payment Intent (支払インテント)**
    - **Charge ID (課金 ID)**

## [](#20230712)2023/07/12

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 検出性の向上のために、フロー内のステップでステップヘッダーの更新ボタンをクリックして、値プロバイダーや他の項目を更新できるようになりました。このボタンは、ステップの更新ボタンの上にマウスポインターを置いたときに表示されます。

## [](#20230703)2023/07/03

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **\[Flow Details (フローの詳細)\]**​ ページには、次の機能拡張が表示されます。
    
    - **\[Flow Details (フローの詳細)\]**​ ページの見出しに ​**\[Last Triggered (最終トリガー)\]**​ 項目が表示されるようになりました。この項目には、最後にフローがトリガーされた時間が表示されます。​**\[Flow Details (フローの詳細)\]**​ ページを更新すると、​**\[Last Triggered (最終トリガー)\]**​ 項目の値も更新されます。
    - **\[Run History (実行履歴)\]**​ セクションに ​**\[Reference ID (参照 ID)\]**​ 項目が表示されるようになりました。イベントトリガーでは、この項目の値は対応する ​**\[Record ID (レコード ID)\]**​ になります。スケジューラーによってトリガーされたイベントでは、実行インスタンスの ​**\[Execution ID (実行 ID)\]**​ の一意の値が作成されます。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 変数をフローの一時ストレージとして定義し、データピルとして使用できるようになりました。変数を定義することで、特定のユースケース (計算を集計して値を保存するなど) を実行できます。フロー内でローカルに変数を定義し、そのフロー内の任意の場所で使用します。

## [](#20230626)2023/06/26

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **カスタム式エディター**​で先行入力がサポートされるようになりました。​**カスタム式エディター**​で算術演算子を入力したり、Enter キー、Tab キー、またはマウスと先行入力を使用して選択したりできます。演算子タブを切り替えて、リストから算術演算子を手動で選択する必要はなくなりました。

## [](#20230615)2023/06/15

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- エラーハンドラーが正式リリースされました。この機能を使用して、フローの特定のステップの接続エラーやロジックエラーを監視し、発生したエラーを処理するためのロジックを指定できます。

## [](#20230613)2023/06/13

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Salesforce Connector で、条件の値にアポストロフィが含まれていても ​<strong>[Get records (レコードを取得)]</strong>​ アクションでエラーがスローされなくなりました。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13192901</p></td>
</tr>
</tbody>
</table>

## [](#20230608)2023/06/08

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである SAP S/4HANA Cloud に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- トリガーまたはアクションを追加するときに、​**\[System Action (システムアクション)\]**​ウィンドウと ​**\[System Event (システムイベント)\]**​ ウィンドウの新しい検索バーを使用して、フローで使用するコネクタまたは共有 API の特定の名前を入力できるようになりました。

## [](#20230524)2023/05/24

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector および NetSuite Connector の ​**Get records**​ アクションで、新しいオプション ​**\[Only the first record (最初のレコードのみ)\]**​ が有効になりました。このオプションを使用すると、検索条件で一意の識別子を使用して単一レコードを返すことができます。選択されている場合、​**Get records**​ アクションは、選択された条件を満たすすべてのレコードを検索し、リスト内の条件を満たす最初のレコードを返します。

## [](#20230505)2023/05/05

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Jira Connector の接続を作成するときに、省略可能な新しい項目 ​**\[Organization Site URL (組織サイト URL)\]**​ が表示されます。​**\[Organization Site URL (組織サイト URL)\]**​ 項目では、接続する Sandbox または本番環境を含む Jira 組織の URL を入力できます。

## [](#20230425)2023/04/25

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- エラーハンドラー (ベータ) を使用できるようになりました。この機能を使用して、フローの特定のステップの接続エラーやロジックエラーを監視し、発生したエラーを処理するためのロジックを指定できます。

## [](#2023-年-4-月-12-日)2023 年 4 月 12 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **カスタム式エディター**​は、次の ​`string`​ 関数をサポートするようになりました。
    
    - `emptyString`
    - `substring`

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のアクションが Slack Connector で使用できるようになりました。
    
    - **Add users to channel (チャネルへのユーザーの追加)**
    - **Create channel (チャネルの作成)**
    - **Send direct message to multiple users (ダイレクトメッセージをユーザーに送信)**

## [](#2023-年-3-月-28-日)2023 年 3 月 28 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コネクタの更新やバグ修正によってフローが中断された場合には、これらの更新について説明するメールが届き、フローエラーを回避するためにどのフローを停止して再アクティブ化する必要があるのかが示されるようになりました。

## [](#2023-年-3-月-24-日)2023 年 3 月 24 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で、ログオン時刻のメタデータが各レコードに登録されるようになりました。
- NetSuite Connector で、​**\[File (ファイル)\]**​ オブジェクトオブジェクトのメタデータが ​**\[Create Actions (アクションの作成)\]**​ レコードで使用できるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 以前は、式をサポートするブール項目がテキスト項目または選択リストとして表示されていました。式をサポートするすべてのブール項目は、テキスト項目と選択リストの両方をサポートするハイブリッド項目として表示されるようになりました。また、テキスト項目に ​`true`​ または ​`false`​ と手動で入力すると、大文字または小文字のどちらで入力したかには関係なく、対応するドロップダウン値がその項目で自動的に選択されます。
- 項目のデータ型アイコンにマウスポインターを置くと、情報ツールチップが表示されるようになりました。

## [](#2023-年-3-月-22-日)2023 年 3 月 22 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Google BigQuery に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2023-年-3-月-14-日)2023 年 3 月 14 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- MuleSoft Anypoint Platform ユーザーは、Mulesoft Composer for Salesforce フローでのコンシューム用に Anypoint Platform で管理されている外部で利用可能な API をビジネスユーザーと共有できるようになりました。この機能強化により、標準のコネクタ以外も含むインテグレーションが可能になります。
- Mulesoft Composer for Salesforce と Anypoint Platform の両方を使用している組織は \[Access Management (アクセス管理)\] を使用して 2 つの組織を接続できるようになりました。

## [](#2023-年-3-月-13-日)2023 年 3 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- レンチアイコンをクリックして ​**\[Import (インポート)\]**​ を選択することで、フローを JSON ファイルとしてインポートできるようになりました。フローのインポート機能は進行中のベータです。

## [](#2023-年-3-月-9-日)2023 年 3 月 9 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Salesforce Connector で、​**\[Run History (実行履歴)\]**​ ページに詳細なエラーログ情報が表示され、より効果的なトラブルシューティングが可能になりました。新しいエラーログには、エラーが発生した日時、エラーの説明、フロー内のエラー発生場所が含まれます。

## [](#2023-年-3-月-2-日)2023 年 3 月 2 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- コンポーザーのコネクタが項目のデフォルト値をサポートしている場合は、コンポーザー UI にその値が選択された状態で表示されるようになりました。ただし、ユーザーはデフォルト値を変更できます。

## [](#2023-年-2-月-21-日)2023 年 2 月 21 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- **「Composer Administrator (コンポーザー管理者)」**​権限を使用できるようになりました。システム管理者は、コンポーザーをインストールした後で、次の権限をユーザーに割り当てることができます。
    
    - **「Composer Administrator (コンポーザー管理者)」**​権限では、​**\[Settings (設定)\]**​ ページにアクセスして、メール設定や API 共有を管理できます。
    - **「Composer User (コンポーザーユーザー)」**​権限では、フローの作成と管理など、コンポーザー機能全体にアクセスできます。
- **「Composer Administrator (Composer 管理者)」**​権限を持つユーザーが ​**\[Settings (設定)\]**​ ページを使用できるようになりました。 このページでは、メール通知設定を表示および編集できます。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Gmail Connector の ​**\[On New Email (新規メール)\]**​ トリガーと ​**\[Send email (メールの送信)\]**​ アクションで添付ファイルをサポートするようになりました。
- **\[Get Attachments (添付ファイルを取得)\]**​ アクションが Gmail Connector で使用できるようになりました。

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 新しいシステムである Sage Intacct に接続できるようになりました。
    
    各コネクタについての詳細は、​[製品ドキュメント](https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_reference)​を参照してください。

## [](#2023-年-2-月-3-日)2023 年 2 月 3 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Microsoft Dynamics 365 Business Central Connector で、以下の機能が強化されました。
    
    - **\[Create Sales Order (販売注文の作成)\]**​ アクションでは、販売注文オブジェクト内で販売注文明細行のリストを作成できるようになりました。
    - **\[Update Sales Order (販売注文の更新)\]**​ アクションでは、販売注文オブジェクトに加えて販売注文明細行のリストも更新できるようになりました。
    - **\[Get Sales Orders (販売注文の取得)\]**​ アクションでは、絞り込んだ販売注文リストに対応する販売注文明細行を取得できるようになりました。
    - **\[On New or Updated Sales Order (新規または更新済み販売注文)\]**​ トリガーでは、新規または更新済みの販売注文に加えて、新規または更新済みの販売注文明細行もチェックするようになりました。
    - 会社の ​**\[Display Name (表示名)\]**​ を使用すると、​**\[Display Name (表示名)\]**​ には、​**\[Company Name (会社名)\]**​ ではなく ​**\[Company ID (会社 ID)\]**​ ドロップダウンの値が表示されるようになりました。

## [](#2023-年-2-月-1-日)2023 年 2 月 1 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Quickbooks Online Connector が、アクションとトリガーのカスタム項目をサポートするようになりました。
- 次のアクションが Quickbooks Online Connector で使用できるようになりました。
    
    - **Create Estimate (見積の作成)**
    - **Get Estimate (見積の取得)**
    - **Update Estimate (見積の更新)**
- 次のトリガーが Quickbooks Online Connector で使用できるようになりました。
    
    - **On New Estimate (新規見積)**
    - **On New or Updated Record (新規または更新済みレコード)**

## [](#2023-年-1-月-26-日)2023 年 1 月 26 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

## [](#2023-年-1-月-23-日)2023 年 1 月 23 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- NetSuite Connector で、​**Get Records**​ アクションを強化するために次のリストオブジェクトが使用できるようになりました。
    
    - Department (部署)
    - Locations (場所)
    - Price Level (価格レベル)
    - Subsidiary (子会社)

## [](#2023-年-1-月-20-日)2023 年 1 月 20 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- Snowflake Connector で、​**\[Select Rows (行の選択)\]**​ アクションに強化されたサンプルデータの解決が含まれるようになりました。

## [](#2023-年-1-月-13-日)2023 年 1 月 13 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- 次のレコードタイプが NetSuite Connector で使用できるようになりました。
    
    - ITEM\_FULFILLMENT
    - ITEM\_GROUP
    - KIT\_ITEM

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=fixedIssues,leveloffset=+2\]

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

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- HTTP Connector で、項目に対して次のページネーション種別がサポートされるようになりました。​**Offset (オフセット)**​。

## [](#2023-年-1-月-11-日)2023 年 1 月 11 日

include:composer::\_partials/release-notes/rn-headings.adoc\[tag=whatsNew,leveloffset=+2\]

- ServiceNow Connector で東京リリースがサポートされるようになりました。