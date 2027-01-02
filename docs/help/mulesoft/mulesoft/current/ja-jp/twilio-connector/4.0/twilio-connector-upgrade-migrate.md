---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e669518a53c7194814973faf62a950a3b42ad242f2b668b9336b865ca7abbf93
title: Twilio Connector のバージョン 4.x へのアップグレード - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/twilio-connector/4.0/twilio-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/twilio-connector/4.0/twilio-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 217aa1dba8a7a1e8673380e9d0d7ff48385732944c84ac4769f935d3dc202cba
description: MuleSoft Documentation Site
products:
  - Twilio Connector
release: "4.0"
latest: false
---
# Twilio Connector のバージョン 4.x へのアップグレード - Mule 4

新しい機能を利用するには、Twilio 用 Anypoint Connector (Twilio Connector) をバージョン 3.x.x からバージョン 4.x.x にアップグレードします。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.x.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.x.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

- すべてのコネクタ操作のプレフィックスが ​`twilio-connector`​ から ​`twilio`​ に変更されました。
- コネクタ設定からプレフィックス ​`property_`​ が削除されました。たとえば、​`property_username=`​ は ​`username=`​、​`property_password=`​ は ​`password=`​ になります。
- Redact Message 操作名が Update Message に変更されました。
- Get Message List 操作名が List Message Old に変更され、次の新しい項目が操作に追加されました。
    
    - Date Sent< (送信日付<)
    - Date Sent> (送信日付>)
    - Page Size (ページサイズ)
- Get Media List 操作名が List Media Old に変更され、次の新しい項目が操作に追加されました。
    
    - Date Created< (作成日付<)
    - Date Created> (作成日付>)
    - Page Size (ページサイズ)
- Get Media 操作名が Fetch Media に変更されました。
- Get Message 操作名が Fetch Message に変更されました。
- Send Message 操作名が Create Message に変更されました。

## [](#新規操作)新規操作

Twilio Connector 4.0 用に 124 個の新しい操作が追加されました。次のような操作があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Twilio 操作</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Account</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を行うアカウントから新しい Twilio サブアカウントを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create address</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウント内に新しいアドレスを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Application</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション内に新しいアプリケーションを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Create Call</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">電話、SIP 対応のエンドポイント、または Twilio クライアント接続への新しい発信コールを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Key</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API キーを削除します。これにより、REST API に対する認証が取り消され、そのシークレットを使用して生成されたすべてのアクセストークンが無効化されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Queue</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">空のキューを削除します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Delete Recording</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウントから録音を削除します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fetch Balance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウント SID に基づいてアカウントの残高を取得します。残高変更はすぐに反映されない場合もあります。子アカウントには残高情報は含まれません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fetch Conference</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カンファレンスのインスタンスを取得します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Payments</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">支払フローの異なるフェーズを使用して支払のインスタンスを更新します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Update Sip Credentials</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログイン情報リソースを更新します。</p></td>
</tr>
</tbody>
</table>

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`twilio`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Twilio Connector (Twilio Connector)\]**​ を選択して ​**\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。
6. Mule プロジェクトの ​`pom.xml`​ ファイルで Twilio Connector 連動関係のバージョンが 4.0.0 であることを確認します。

Studio はコネクタを自動的にアップグレードします。

## [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\] または \*​\[Console (コンソール)\]** ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Twilio Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`4.0.0`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Twilio Connector リファレンス](https://docs.mulesoft.com/jp/twilio-connector/4.0/twilio-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)