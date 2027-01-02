---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ba9a7e32ec25a8f407b94767914c0c6005b5a7c459a673f73d1c86d6679ffb8
title: FAQ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/exchange2-faq.md
canonical_url: https://docs.mulesoft.com/jp/exchange/exchange2-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9085bb6ccb2ee3bc86031bbcd09087ef147e3de7557b490773d606fef60255c4
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# FAQ

このトピックでは、よくある質問とその回答をまとめました。

## [](#ドラフトのレビューとパブリッシュに期待されるワークフローは)ドラフトのレビューとパブリッシュに期待されるワークフローは?

Exchange にはドラフト機能があります。ドラフト状態のコンテンツは、ドラフトがパブリッシュされるまで非表示になります。

ユーザーはドラフトを作成して 2 番目のユーザーと URL を共有できます。2 番目のユーザーはこれらのページをレビューし、パブリッシュすることができます。

すべてのコントリビューターは、ドラフトをパブリッシュする権限を含め、同じ権限を持っています。職務の分離は Exchange によって適用されず、ユーザーが順守する必要があります。

ユーザーはドラフトを削除できます。それにより、ドラフトに加えられたすべての変更は破棄されます。

## [](#開発者ポータルの最新のバージョンの場所は)開発者ポータルの最新のバージョンの場所は?

MuleSoft 開発者ポータルは [https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/) にあります。

## [](#api-portal-を作成する方法は)API Portal を作成する方法は?

Anypoint Platform の組織のシステム管理者または Exchange 管理者が Exchange に初めてログインしたときに、 公開ポータルが自動的に作成されます。ポータルへのリンクは左の ナビゲーションバーに表示されます。API アセットをポータルに追加したら、インターネットで 表示されるようになります。ポータルにアセットを追加する方法については、​[「アセットが公開ポータルに表示されない理由は?」](#whynoinpp)​を参照してください。

ポータルの URL の形式は ​`https://anypoint.mulesoft.com/exchange/portals/YOUR_LOGIN_NAME/`​ です。

## [](#whynoinpp)アセットが公開ポータルに表示されない理由は?

\[Share (共有)\] ボタンをクリックして \[Add to the Public Portal (公開ポータルに追加)\] をクリックし、SOAP API、HTTP API、AsyncAPI、OAS または RAML REST API アセットを公開ポータルに追加できます。アセットを公開ポータルと共有すると、そのアセットが公開され、公開ポータルの URL でインターネット上の全員に表示されます。

## [](#公開ポータルからアセットを削除する方法は)公開ポータルからアセットを削除する方法は?

Exchange でアセットをクリックして \[Share (共有)\] をクリックします。\[Add to the Public Portal (公開ポータルに追加)\] をクリックします。\[API version (API バージョン)\] チェックボックス項目をクリックしてオフにします。\[Share (共有)\] をクリックします。Exchange で ブラウザーの画面を更新すると、アセットの \[Overview (概要)\] の \[Visibility (表示)\] 設定が \[Private (非公開)\] に変更されています。

## [](#アセットの名前を変更しても-exchange-で古い名前が使用される理由は)アセットの名前を変更しても Exchange で古い名前が使用される理由は?

アセットの名前を変更したら、キーボードの Return (または Enter) キーを押します。Return キーを 押さないと、Exchange でのアセット名は変更前の名前に戻されます。

## [](#json-スニペットを-exchange-に追加し別の-json-スキーマからそのスニペットを参照できますか)JSON スニペットを Exchange に追加し、別の JSON スキーマからそのスニペットを参照できますか?

RAML データ型は使用できますが、別の JSON スキーマによって参照される JSON は使用できません。

## [](#studio-6-を使用する-windows-7-の-exchange-アセットに-css-がない理由は)Studio 6 を使用する Windows 7 の Exchange アセットに CSS がない理由は?

Exchange は、Windows の最新バージョンの Chrome、Firefox、および Internet Explorer 11 でのみ機能します。IE 9 はサポートされていないため、Exchange は正しく表示されません。

## [](#maven-を介して-exchange-にカスタムコネクタを転送するときにカスタムアイコンを定義する方法は)Maven を介して Exchange にカスタムコネクタを転送するときに、カスタムアイコンを定義する方法は?

PUT を使用して、アイコン分類子と共に SVG アイコンを Exchange REST API にアップロードできます。Exchange ではそのアイコンの周囲に丸い境界線が追加されます。認証ヘッダーにベアラーとアクセストークンを渡す必要があります。

たとえば、アイコンファイルを HTTP 本文に追加し、次のような PUT を使用します。

https://maven.anypoint.mulesoft.com/api/v1/organizations/:organizationId/maven/:groupId/:assetId/:version/:assetId-:version-icon.svg

## [](#ci-および-cd-パイプラインの一部として-exchange-へのアセットの公開を統合できますか)CI および CD パイプラインの一部として Exchange へのアセットの公開を統合できますか?

[Exchange Experience API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-experience-api/)​ を使用して、違いがある場合はそれを検出できるため、変更がない場合は Exchange に再パブリッシュしないようにします。

## [](#exchange-から-raml-ファイルをダウンロードする-api-はありますか)Exchange から RAML ファイルをダウンロードする API はありますか?

[Graph API (推奨)](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-graph-http/)​ または [Exchange Experience API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/exchange-experience-api/)​ を使用できます。

## [](#api-のオーナーを変更する方法は)API のオーナーを変更する方法は?

次の REST API コマンドを使用できます。

```console
curl -X POST \
https://anypoint.mulesoft.com/apiplatform/repository/v2/organizations/<org-id>/apis/<api-id>/permissions \
-H 'authorization: Bearer <OMITTED>' \
-H 'content-type: application/json' \
-d '{"userId":"<user-id>"}'
```