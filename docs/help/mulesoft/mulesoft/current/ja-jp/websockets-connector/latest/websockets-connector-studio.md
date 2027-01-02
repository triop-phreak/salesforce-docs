---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a11e2524146bea157e50681fb1ed920318ec9ad5ff33f469bd296bbb9005cbe7
title: WebSockets の Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/websockets-connector/latest/websockets-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/websockets-connector/latest/websockets-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc7a45b2f77e6572610fe96efc69db1c702923e5e6e7e49850c9e6cb82d6efd9
description: MuleSoft Documentation Site
products:
  - WebSockets Connector
release: "1.0"
latest: true
---
# WebSockets の Studio 設定

Anypoint Studio でコネクタを設定する手順は、次のとおりです。

1. コネクタを Studio プロジェクトに追加します。
2. コネクタを設定します。
3. コネクタの入力元を設定します。

## [](#studio-プロジェクトへのコネクタの追加)Studio プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。Studio タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] ビューから追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で「websockets」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「websockets」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#コネクタの設定)コネクタの設定

1. **\[Global Elements (グローバル要素)\]**​ タブに移動して、​**\[Create (作成)\]**​ をクリックします。
2. **\[Connector Configuration (コネクタ設定)\]**​ から、​**\[WebSockets Config (WebSockets 設定)\]**​ を選択します。
3. コネクタで受信要求をリスンするには、​**\[Configure Inbound WebSocket (インバウンド WebSocket を設定)\]**​ セクションをオンにします。  
    外部サービスに対する要求を実行するには、​**\[Configure Outbound WebSocket (アウトバウンド WebSocket を設定)\]**​ セクションをオンにします。  
    アプリケーションでインバウンド接続とアウトバウンド接続の両方を実行する場合は両方のセクションをオンにできます。

### [](#インバウンド-websockets-の設定)インバウンド WebSockets の設定

1. **\[Global Elements (グローバル要素)\]**​ タブに移動して、​**\[Create (作成)\]**​ をクリックします。
2. **\[Connector Configuration (コネクタ設定)\]**​ から、​**\[HTTP Listener Config (HTTP リスナー設定)\]**​ を選択します。
3. WebSockets 設定で、​**\[Server settings (サーバー設定)\]**​ ボックスをオンにします。
4. リスナーベースパスを指定して (省略可能)、以前に作成した HTTP リスナー設定を参照します。

### [](#アウトバウンド-websockets-の設定)アウトバウンド WebSockets の設定

1. WebSockets 設定で、​**\[Client settings (クライアント設定)\]**​ ボックスをオンにします。
2. 次の省略可能なプロパティを指定します。  
    
    - Host (ホスト)
    - Port (ポート)
    - Path (パス)
3. **\[Default Headers (デフォルトヘッダー)\]**​ および ​**\[Query Parameters (クエリパラメーター)\]**​ セクションで、ドロップダウンリストからオプションを選択することでヘッダーおよびクエリパラメーターのデフォルト値を導入できます。
    
    1. **\[Expression (式)\]**​ を選択して ​`dwl`​ 式を入力します。
    2. **\[Edit Inline (インラインで編集)\]**​ をクリックして、\[+\] 記号をクリックしてキーと値のペアを入力します。

## [](#入力元を設定する)入力元を設定する

コネクタの入力元を設定します。

コネクタの次の操作を Studio キャンバスの ​**\[Source (ソース)\]**​ 領域に配置できます。

- Inbound Listener
- On Outbound Socket Message
- On Inbound Connection (Inbound Listener が必要)
- On Socket Closed

## [](#次のステップ)次のステップ

これで Studio の設定が完了しましたので、​[「コネクタの設定」](https://docs.mulesoft.com/jp/websockets-connector/latest/websockets-connector-config-topics)​で他の設定に関する情報を確認してください。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [WebSockets Connector の概要](https://docs.mulesoft.com/jp/websockets-connector/latest/)
- [XML と Maven の設定](https://docs.mulesoft.com/jp/websockets-connector/latest/websockets-connector-xml-maven)