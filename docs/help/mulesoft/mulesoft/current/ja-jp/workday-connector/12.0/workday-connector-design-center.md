---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 26a629c1b4ff1336f186f54dc33113ba73cbf808c0f46e3a6ee79e5e4993a6ce
title: Workday - Design Center 設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/workday-connector/12.0/workday-connector-design-center.md
canonical_url: https://docs.mulesoft.com/jp/workday-connector/12.0/workday-connector-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f4089f24d56547e21c0570307b331fda81629598e1803572b50024434efc014
description: MuleSoft Documentation Site
products:
  - Workday Connector
release: "12.0"
latest: false
---
# Workday - Design Center 設定 - Mule 4

Anypoint Design Center の Flow Designer を使用すると、アプリケーションを視覚的に作成できます。Flow Designer を使用するには、Anypoint Platform 管理者と協力して[デザイン環境](https://docs.mulesoft.com/jp/access-management/environments#to-create-a-new-environment)​があることを確認します。 詳細は、[「Flow Designer ツアー」](https://docs.mulesoft.com/design-center/)​を参照してください。

Flow Designer でアプリケーションを作成する手順は、次のとおりです。

- アプリケーションの入力元 (トリガー) を設定する。
- アプリケーションの対象コンポーネントを設定する。

Design Center 項目値についての詳細は、[「Workday Connector リファレンス」](https://docs.mulesoft.com/jp/workday-connector/12.0/workday-reference)​を参照してください。

## [](#入力元トリガーを設定する)入力元トリガーを設定する

トリガーによりアプリケーションを開始します。Workday Connector により、Workday で新しいオブジェクトが作成されたときにアプリケーションを開始する New Object Trigger 操作が実現されます。必要であれば、HTTP Listener 操作を使用してブラウザーから、または `curl`​ などのコマンドを使用してアプリケーションを開始することもできます。 その他の方法として、スケジューラーを使用して予定時刻にアプリケーションを開始することもできます。

1. Design Center で、**\[Create (作成)\]**​ をクリックします。
2. **\[Create new application (新規アプリケーションの作成)\]**​ をクリックします。
3. **\[Project name (プロジェクト名)\]**​ の値を指定して、**\[Create (作成)\]**​ をクリックします。
4. **\[Go straight to canvas (キャンバスに直接移動)\]**​ をクリックして **\[Let’s get started (はじめよう)\]**​ から離れて Flow Designer に移動します。
5. トリガーカードをクリックします。
6. Workday Connector を入力元のトリガーとして使用している場合、そのコネクタを検索します。そうでない場合は、HTTP またはスケジューラーを使用できます。
7. New Object Trigger 操作を使用している場合は次の項目に入力します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 55%;">
<col style="width: 15%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須かどうか</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Object Types (オブジェクト種別)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポーリングをトリガーするオブジェクト種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Scheduling Strategy (スケジュール戦略)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポーリングによってアプリケーションをトリガーするスケジューラー設定。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Frequency (頻度)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>時間単位のポーリング頻度。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Start delay (開始遅延)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>開始前にスケジューラーが待機する時間。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Time Unit (時間単位)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Frequency (頻度)</strong>​ と <strong>Start delay (開始遅延)</strong>​ の値の時間単位。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
</tbody>
</table>
8. **\[Test (テスト)\]**​ をクリックします。

Design Center のすべての変更が自動的に保存されます。

## [](#対象コンポーネントを設定する)対象コンポーネントを設定する

対象コンポーネントにより、トリガーから受信したデータをアプリケーションが処理できます。Workday Connector により、教育組織、人事、プロフェッショナルサービス、給与、手当の管理のためのタスクを実行するために使用できる操作が実現されます。

1. トリガーカードの横にある **\[+\]**​ をクリックします。
2. **\[Select a component (コンポーネントを選択)\]**​ で、Workday Connector を検索します。
3. コネクタ名を選択します。
4. コネクタの操作を選択します。
5. 次の項目に入力します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 55%;">
<col style="width: 15%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">必須かどうか</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Configuration (設定)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用する設定の名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>操作</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行する操作の種別。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>はい</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Content (コンテンツ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>操作のペイロード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いいえ</p>
</div></div></td>
</tr>
</tbody>
</table>
6. **\[Test (テスト)\]**​ ボタンをクリックして接続をテストします。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)