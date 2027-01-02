---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 177aae1d4fe702cb11647cf6a53316a0face3f615cdbdb607d9f22c22222ad63
title: 生産保全に関する OSISoft PI セットアップガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/manufacturing/latest/osisoft-pi-setup-guide.md
canonical_url: https://docs.mulesoft.com/jp/manufacturing/latest/osisoft-pi-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 087b109286cb65d0b669feaba18b8ccffe16df06b286e65428e4223aac8a405a
description: MuleSoft Documentation Site
products:
  - Manufacturing
release: "1.4"
latest: true
---
# 生産保全に関する OSISoft PI セットアップガイド

このセクションでは、PI サーバーに接続して PI データサーバーから時系列データを取得するためにいくつかのコンポーネントを設定する方法について説明します。

## [](#設定手順)設定手順

1. [PI データサーバーの接続](#pi-データサーバーの接続)
2. [PI Web API の設定](#pi-web-api-の設定)
3. [Web API システムの設定](#web-api-システムの設定)
4. [PI Randomizer インターフェースを設定する](#pi-randomizer-インターフェースを設定する)
5. [PI ポイントの設定](#pi-ポイントの設定)
6. [PI Web API を使用した PI ポイントの属性と値の取得](#pi-web-api-を使用した-pi-ポイントの属性と値の取得)
7. [このユースケースの PI ポイントの設定](#このユースケースの-pi-ポイントの設定)

## [](#pi-データサーバーの接続)PI データサーバーの接続

PI データサーバーは、PI ポイントの設定をホストしたり、PI ポイントの値を保存したり、PI Web API が PI データサーバーに接続してクライアントのデータを取得することを許可したりします。各自のマシンから PI データサーバーの実行中のインスタンスに接続できることを確認します。

1. Windows メニュー項目または PI System の場所 (通常は C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\PI System) に移動します。
2. PI System Explorer を実行し、\[Servers (サーバー)\] メニューを選択します。
3. データサーバー (とアセットサーバー) が接続されている場合、これ以上の設定は必要がありません。接続されていない場合、\[Tools (ツール)\] > \[Options (オプション)\] メニューを選択します。
4. \[PI Trust (PI トラスト)\] を確認して、\[Windows Security (Windows セキュリティ)\] をオフにして、\[Allow login prompt (ログインプロンプトを許可)\] をオンにします。次に、データサーバーを接続しようとすると、Windows 認証と Windows ログイン情報を使用してプロンプトが表示されます。

## [](#pi-web-api-の設定)PI Web API の設定

REST を使用して PI ポイントの属性と値を取得するには、PI Web API を設定する必要があります。

1. Windows メニュー項目または PI System の場所 (通常は C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\PI System) に移動します。
2. PI Web API Admin Utility を実行して、PI Asset Server インスタンスに接続します。
3. HTTPS ポート 443 とファイアウォール例外を選択します。
4. \[Bypass Advanced Certification Check (高度な認証チェックをバイパス)\] を選択します。
5. アカウント種別とアカウント名を選択します。
6. AF サーバーおよびデータベースとデータサーバーを選択します。
7. 画面に従って設定を続行し、PI Web API URL をメモします。

## [](#web-api-システムの設定)Web API システムの設定

このセクションでは、サポートされているがデフォルトでは設定されていない設定項目について説明します。Web API システムを設定する手順は、次のとおりです。

1. PI System Explorer を開きます。
2. \[Database (データベース)\] をクリックして \[Configuration (設定)\] を選択します。
3. \[Elements (要素)\] / \[OSISoft\] / \[PI Web API\] / \[​PI\_S​erver\_Host\] / \[System Configuration (システム設定)\] を展開し、\[Attributes (属性)\] タブをクリックします。
4. 次の項目を設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">詳細</th>
<th class="tableblock halign-left valign-top">コメント</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Basic Auth config (基本認証設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* AuthenticationMethods を選択する<br>
* [Value (値)] 項目で、[String Array (文字列配列)] をクリックする<br>
* [value (値)] に「Basic」 (基本) と入力し、[Add (追加)] をクリックする<br>
* [Check-In (チェックイン)] ボタンをクリックする</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントを認証して Web API に接続する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bulk Request config (一括要求設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* IgnoreCacheControlForBulkRequests が表示された場合は、True に設定されていることを確認する<br>
* 表示されない場合は、上部の [New Attribute (新規属性)] ボタンをクリックし、値を IgnoreCacheControlForBulkRequests、型を Boolean、値を True に設定する<br>
* [Check-In (チェックイン)] ボタンをクリックする</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数のポイントのデータを取得するには、値に URL を設定する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST Request config (POST 要求設定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">* EnableCSRFDefense を false に設定する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">403 スイートアクセス拒否エラーを回避するには、POST が機能している必要があります。</p></td>
</tr>
</tbody>
</table>

## [](#pi-randomizer-インターフェースを設定する)PI Randomizer インターフェースを設定する

ランダムインターフェースを設定し、Windows サービスとしてインストールする手順は、次のとおりです。

1. PI Interface Configuration Utility を実行します。
2. \[Interface (インターフェース)\] > \[New Windows interface instance from a bat file (bat ファイルから Windows インターフェースインスタンスを新規作成)\] または \[New Windows interface instance from an exe file and browse (exe ファイルから Windows インターフェースインスタンスを新規作成)\] を選択し、ランダムインターフェースインストールディレクトリ (通常は C:\\Program Files\\PIPC\\Interfaces\\Random (random.exe または random.bat ファイルが含まれる)) を参照します。
3. \[Host PI data server (PI データサーバーをホスト)\] を選択し、\[追加 (追加)\] をクリックします。
4. \[general (全般)\] セクションでポイントソースが R であることを確認し、\[scan frequency (スキャン頻度)\] でランダムインターフェースで PI ポイントをシミュレーションする頻度を指定します。複数の頻度を指定できます。
5. \[Service (サービス)\] セクションで、tcp/ip が連動関係として選択されていることを確認します。

## [](#pi-ポイントの設定)PI ポイントの設定

PI Interface for Random Simulator Data は、PI Data Archive (テストデータの優れたソース) と共にインストールされて設定されます。さまざまな種別のランダムデータを生成するようにポイントを設定できます。このインターフェースのデフォルトのポイントソースは R です。

Point Builder で PI ポイントを設定できます。PI System Management Tools を実行し、\[Points (ポイント)\] > \[Point Builder\] を選択します。 . \[New (新規)\] をクリックし、次のセクションで説明されているようにポイントの詳細を入力します。

### [](#general-一般-タブ)\[General (一般)\] タブ

- Name (名前): すべてのポイントで一意の名前 (FlowLevel-M23 など) にする必要があります。
- Descriptor (記述子): 一部の重要な情報 (マシンやポイントがアタッチされている場所など) を保存するために使用できます。
- Stored Value (保存される値): データサーバーへの値の保存方法。リアルタイムデータを選択します。
- Point Source (ポイントソース): 値のソース。ランダムインターフェースの場合は、\[R\] を選択します。
- Point Class (ポイントクラス): \[Classic (クラシック)\] を選択します。
- Point Type (ポイントの型): ポイントのデータ型 (整数、浮動小数点、文字列、タイムスタンプ、blob、デジタルなど)
- Digital Set (デジタルセット): データ型が \[Digital (デジタル)\] の場合、デジタルセットで定義された値のセットを選択します。
- Eng Units (工学単位): 測定されるポイントの工学単位 (フローの場合は PSI、温度の場合は F)。

### [](#archive-アーカイブ-タブ)\[Archive (アーカイブ)\] タブ

- Typical Value (通常の値): ポイントの通常の値 (50 など)
- Zero (ゼロ): ポイントの最小値 (10 など)
- Span (範囲): ポイントの最大値 (100 など)
- \[Scan (スキャン)\] と \[Archiving (アーカイブ)\] がオンになっていることを確認します。

### [](#classic-クラシック-タブ)\[Classic (クラシック)\] タブ

\[Location (場所)\] の値 (1 ～ 5) は、使用されるランダムインターフェースのデータ型とスキャンクラス、各値間の目的の変化量、中間ポイントが現在の値にリセットされる前に変更する値の数によって決まります。すべての場所の値が各ポイントで必要なわけではありません。次に例を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">値</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location1</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">範囲が 100 の場合、各スキャンで 1 10*(100/1000 = 1) ずつ値を変更できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25 個のランダムな値の後に、現在の値にリセットされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PI ポイントのスキャンクラス。random.bat またはランダムインターフェース設定を確認します。PI ポイントは 1 行目に従って変更されるため、それが 30 秒だった場合、PI ポイントは 30 秒ごとに変更されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポイントのデータ型に応じた 0 ～ 5 の数値。</p></td>
</tr>
</tbody>
</table>

**デジタルステートの設定**

ポイントのデータ型として \[Digital (デジタル)\] を選択した場合、その値は、デジタルステートで指定されたいずれかの値になります。

1. \[Points (ポイント)\] > \[Digital States (デジタルステート)\] を選択し、\[Add (追加)\] アイコンをクリックします。
2. ステート値のセットにステート名を付けます。

メンテナンス状況のデジタルステートは、​`0=アクティブ`​および ​`1=破損`​になります。

## [](#pi-web-api-を使用した-pi-ポイントの属性と値の取得)PI Web API を使用した PI ポイントの属性と値の取得

PI サーバー、データサーバー、Web API、ランダムインターフェースおよび PI ポイントが設定されたら、PI Web API を使用して PI サーバーのポイントの属性と値を取得および更新できます。Web API では、Web を介して PI サーバーとやりとりするための REST インターフェースが提供されます。

次の表に、PI ポイント情報を取得するための一般的なエンドポイントを示します。PI サーバーの各ポイントおよびアセットは、一意の webId を使用して識別されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">Web API URL</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PI Web API のホームページ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://host:port/piwebapi/" class="bare">https://host:port/piwebapi/</a></code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての PI ポイントの属性を取得する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://host:port/piwebapi/dataservers/DataServer_webId/points" class="bare">https://host:port/piwebapi/dataservers/DataServer_webId/points</a></code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された複数の PI ポイントの属性を取得する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://host:port/piwebapi/points/multiple?webId=Point1_WebId_&amp;webId=Point2_WebId" class="bare">https://host:port/piwebapi/points/multiple?webId=Point1_WebId_&amp;webId=Point2_WebId</a></code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定の PI ポイントの値を取得する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://host:port/piwebapi/streams/Point_webId/value" class="bare">https://host:port/piwebapi/streams/Point_webId/value</a></code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された複数の PI ポイントの値を取得する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code><a href="https://host:port/piwebapi/streamsets/value?webId=Point1_webId_&amp;webId=Point2_webId" class="bare">https://host:port/piwebapi/streamsets/value?webId=Point1_webId_&amp;webId=Point2_webId</a></code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST を使用して指定された複数の PI ポイントの属性を取得する POST メソッド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST: <code><a href="https://host:port/piwebapi/batch" class="bare">https://host:port/piwebapi/batch</a></code><br>
<code>Body:{ "1" : { "Method": "GET", "Resource": "https://host:port/piwebapi/points/multiple?webId=Point1_webId&amp; webId=Point2webId" } }</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST メソッドを使用して指定された複数の PI ポイントのデータ値を取得する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">POST: <code><a href="https://host:port/piwebapi/batch" class="bare">https://host:port/piwebapi/batch</a></code><br>
<code>Body:{ "1" : { "Method": "GET", "Resource": "https://host:port/piwebapi/streamsets/value?webId=Point1_webId&amp;webId=Point2_webId" } }</code></p></td>
</tr>
</tbody>
</table>

## [](#このユースケースの-pi-ポイントの設定)このユースケースの PI ポイントの設定

このユースケースでは、いくつかのマシンの振動の差分、温度、油量、騒音レベル、メンテナンス状況を測定します。次の表に、あるマシンの以下の PI ポイントの設定を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">属性</th>
<th class="tableblock halign-left valign-top">Point1</th>
<th class="tableblock halign-left valign-top">Point2</th>
<th class="tableblock halign-left valign-top">Point3</th>
<th class="tableblock halign-left valign-top">Point4</th>
<th class="tableblock halign-left valign-top">Point5</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" colspan="6"><p class="tableblock"><em>[General (一般)] タブ</em></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Vibration Delta (振動の差分)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Temperature (温度)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Oil Level (油量)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Noise Level (騒音レベル)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maintenance Status (メンテナンス状況)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Descriptor (記述子)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Machine1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Machine1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Machine1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Machine1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Machine1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Stored Values (保存される値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リアルタイムデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リアルタイムデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リアルタイムデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リアルタイムデータ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リアルタイムデータ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Point Source (ポイントデータソース)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Point Class (ポイントクラス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">classic (クラシック)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">classic (クラシック)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">classic (クラシック)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">classic (クラシック)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">classic (クラシック)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Point Type (ポイントの型)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Int32</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Int32</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Int32</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Int32</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Digital (デジタル)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Digital Set (デジタルセット)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">MachineStatus</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Eng Units (工学単位)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Hz</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">F</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Percentage (パーセント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Decibels (デシベル)</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Display Digits (表示桁数)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="6"><p class="tableblock"><em>[Archive (アーカイブ)] タブ</em></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Typical Value (通常の値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">125</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">115</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Span (範囲)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">160</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">160</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Zero (ゼロ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">90</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">70</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Scan (スキャン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Archiving (アーカイブ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オン</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="6"><p class="tableblock"><em>[Classic (クラシック)] タブ</em></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location1</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location2</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location3</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Location5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" colspan="6"><p class="tableblock"><em>Misc (その他)</em></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Station Data (定常データ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Station Data (定常データ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Station Data (定常データ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Station Data (定常データ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Random Data (ランダムデータ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Scale (スケール)</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [前提条件](https://docs.mulesoft.com/jp/manufacturing/latest/prerequisites)
- [MuleSoft Accelerator for Manufacturing](https://docs.mulesoft.com/jp/manufacturing/latest/)