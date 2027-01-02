---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff485b6d0c0139241c9f0044152c262c496b9faec0134bce1486705c1b15d3c2
title: コントロールプレーンにアクセスするための Mule プロパティの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/hyperforce/configure-mule-hyperforce.md
canonical_url: https://docs.mulesoft.com/jp/hyperforce/configure-mule-hyperforce
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8f30a065f448204d7036af374724b7b231b229889a374837442d0df2ed4b5dc6
description: MuleSoft Documentation Site
products:
  - Hyperforce Infrastructure
latest: true
---
# コントロールプレーンにアクセスするための Mule プロパティの設定

デフォルトでは、Mule runtime engine (Mule) は US クラウドコントロールプレーンに接続するように設定されています。ほかのクラウドで Mule を使用するには、以下を実行する必要があります。

- Mule が正しいコントロールプレーンを参照できるように設定プロパティを再定義する。
- 組織に属する環境の​[クライアント ID とクライアントシークレット](#access-management::managing-business-groups.adoc#client-id-and-secret)​を提供する。

これらのデフォルトプロパティを上書きしない場合、それらのクラウドリージョンで Mule の API ゲートウェイ機能が無効になります。

`wrapper.conf ファイル`​、コマンドライン、CloudHub 2.0 を使用して、Mule プロパティを設定できます。Maven を使用して Mule プロパティを設定するには、​[「Maven を使用したアセットのパブリッシュ」](https://docs.mulesoft.com/jp/exchange/to-publish-assets-maven#publish-an-asset-to-exchange-using-maven)​を参照してください。

## [](#wrapper-conf-ファイルの-mule-プロパティを設定する)Wrapper.conf ファイルの Mule プロパティを設定する

`wrapper.conf`​ ファイルで Mule を設定するには、次のプロパティを変更して、​`<n>`​ を ​`wrapper.conf`​ 内で一意の整数値に置き換えます。サポートされているリージョンエンドポイントドメインを使用していることを確認してください。

- `eu1.platform.mulesoft.com`
- `ca1.platform.mulesoft.com`
- `jp1.platform.mulesoft.com`

次の例は、カナダクラウド (​`ca1.platform.mulesoft.com`​) の ​`wrapper.conf`​ ファイル設定を示しています。

wrapper.java.additional.<n>=-Danypoint.platform.client\_id=<environment client ID>
wrapper.java.additional.<n>=-Danypoint.platform.client\_secret=<environment client secret>
wrapper.java.additional.<n>=-Danypoint.platform.base\_uri=https://ca1.platform.mulesoft.com
wrapper.java.additional.<n>=-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.ca1.platform.mulesoft.com

## [](#コマンドラインで-mule-プロパティを設定する)コマンドラインで Mule プロパティを設定する

コマンドラインで Mule プロパティを設定するには、Mule を開始するときに次のオプションを使用します。​`./`​ は、Unix 環境にのみ適用されます。サポートされているリージョンエンドポイントドメインを使用していることを確認してください。

- `eu1.platform.mulesoft.com`
- `ca1.platform.mulesoft.com`
- `jp1.platform.mulesoft.com`

次の例は、コマンドを介した EU クラウド ​`eu1.platform.mulesoft.com`​ のプロパティ設定を示しています。

./mule -M-Danypoint.platform.client\_id=<environment client ID> -M-
Danypoint.platform.client\_secret=<environment client secret> -M-Danypoint.platform.base\_uri=eu1.platform.mulesoft.com
-M-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.platform.mulesoft.com

## [](#cloudhub-2-0-の-mule-プロパティを設定する)CloudHub 2.0 の Mule プロパティを設定する

CloudHub 2.0 にデプロイする場合、Anypoint Runtime Manager の ​**\[Properties (プロパティ)\]**​ タブで次のプロパティを含めます。また、サポートされているリージョンエンドポイントドメインを使用していることを確認してください。

- `eu1.platform.mulesoft.com`
- `ca1.platform.mulesoft.com`
- `jp1.platform.mulesoft.com`

次の例は、日本クラウド ​`jp1.platform.mulesoft.com`​ のプロパティ設定を示しています。

anypoint.platform.client\_id=<environment client ID>
anypoint.platform.client\_secret=<environment client secret>
anypoint.platform.base\_uri=https://jp1.platform.mulesoft.com
anypoint.platform.analytics\_base\_uri=https://analytics-ingest.jp1.platform.mulesoft.com

## [](#関連情報)関連情報

- [コントロールプレーンへの Mule アプリケーションのデプロイ](https://docs.mulesoft.com/jp/hyperforce/)