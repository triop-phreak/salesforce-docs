---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f0a15cbc9042b22d9d6bb22d9961ac9689855bcd5a41de04b6fd11f6ab4df6b
title: RPA を使用したドキュメントの処理と結果の取得
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/automate-document-processing-with-rpa.md
canonical_url: https://docs.mulesoft.com/jp/idp/automate-document-processing-with-rpa
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e3f4be4a8a6deac0a0983811a998d806a7e7893bcd26452ac99e59fb0576662
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# RPA を使用したドキュメントの処理と結果の取得

自動化プロジェクトで \[Submit Document to MuleSoft IDP (ドキュメントを MuleSoft IDP に送信)\] アクションステップと \[Retrieve Results from MuleSoft IDP (MuleSoft IDP から結果を取得)\] アクションステップを使用して、MuleSoft RPA でパブリッシュ済みドキュメントアクションを実行できます。 ドキュメントアクションを Anypoint Exchange にパブリッシュすると、RPA で使用できるようになります。RPA で IDP アクションステップを使用する前に、接続アプリケーションを作成し、アクセストークンを取得する必要があります。

ドキュメントアクションの実行に RPA を使用しない場合は、[API を使用したドキュメントの処理と結果の取得](https://docs.mulesoft.com/jp/idp/automate-document-processing-with-the-idp-api)の説明に従って IDP API を設定してコールします。

## [](#始める前に)始める前に

次の Anypoint 権限があることを確認します。

Execute Published Actions (パブリッシュ済みアクションの実行)

ユーザーがパブリッシュされたドキュメントアクションを実行し、実行結果を取得できるようにします。

## [](#接続アプリケーションの作成)接続アプリケーションの作成

IDP API と通信するには、次の詳細を使用して接続アプリケーションを作成します。

- Type (種別): `App acts on its own behalf (client credentials) (アプリケーションが自身ために行動する (クライアントログイン情報))`
- Scopes (スコープ): `Execute Published Actions (パブリッシュ済みアクションの実行)`

接続アプリケーションを作成したら、後で使用するために、その ​**ID**​ と​**シークレット**​をコピーしておきます。

詳細は、[接続アプリケーション](https://docs.mulesoft.com/jp/access-management/connected-apps-overview)を参照してください。

## [](#パブリッシュ済みドキュメントアクションの実行)パブリッシュ済みドキュメントアクションの実行

パブリッシュ済みドキュメントアクションを実行するには、RPA で \[Submit Document to MuleSoft IDP (ドキュメントを MuleSoft IDP に送信)\] アクションステップを使用します。このアクションステップでは、パブリッシュ済みドキュメントアクションを参照し、実行 ID と処理するファイルのパスを指定してアクションを実行できます。\[Retrieve Results from MuleSoft IDP (MuleSoft IDP から結果を取得)\] アクションステップを設定するときに実行 ID を使用して、実行から結果を取得します。

パブリッシュ済みドキュメントアクションを照会すると、対応する項目のデータを抽出するために、各プロンプトで選択されたモデルが IDP で使用されます。

\[Submit Document to MuleSoft IDP (ドキュメントを MuleSoft IDP に送信)\] アクションステップは、組織内のユーザーを偽装してドキュメントアクションを実行します。そのため、Anypoint Platform で「Execute Published Actions (パブリッシュ済みアクションの実行)」権限を持つユーザーの認証ログイン情報を使用する必要があります。

設定の詳細は、[Submit Document to MuleSoft IDP](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mulesoft-idp-submit-document-to-mulesoft-idp)を参照してください。

## [](#実行結果の取得)実行結果の取得

ドキュメントアクションの実行結果を取得するには、RPA で \[Retrieve Results from MuleSoft IDP (MuleSoft IDP から結果を取得)\] アクションステップを使用します。このアクションステップでは、以前に対応する \[Submit Document to MuleSoft IDP (ドキュメントを MuleSoft IDP に送信)\] の実行で使用した実行 ID を指定することで、ドキュメントアクションの実行結果を照会できます。

パブリッシュ済みドキュメントアクションを照会すると、対応する項目のデータを抽出するために、各プロンプトで選択されたモデルが IDP で使用されます。

設定の詳細は、[Retrieve Results from MuleSoft IDP](https://docs.mulesoft.com/rpa-builder/latest/toolbox-mulesoft-idp-retrieve-results-from-mulesoft-idp)を参照してください。

## [](#関連情報)関連情報

- [事前作成済みのスキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/creating-document-actions)
- [ドキュメントアクションのパブリッシュ](https://docs.mulesoft.com/jp/idp/publishing-document-actions)