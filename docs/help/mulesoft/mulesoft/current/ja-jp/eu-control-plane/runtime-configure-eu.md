---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b05d42163178dfefefb06a33807a67f5f6a25b863a0aa82e100b2152ce5894c
title: EU コントロールプレーンに接続するための Mule の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/eu-control-plane/runtime-configure-eu.md
canonical_url: https://docs.mulesoft.com/jp/eu-control-plane/runtime-configure-eu
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0873826d77c5b603db270444d66c7bdefe82a146358fc302e6c7a9aa597308c
description: MuleSoft Documentation Site
products:
  - EU コントロールプレーン
latest: true
---
# EU コントロールプレーンに接続するための Mule の設定

EU コントロールプレーン内で Mule Runtime Engine を使用するには、Mule Runtime Engine から EU コントロールプレーンを参照できるようにする設定プロパティを再定義する必要があります。組織に属する環境のクライアント ID とクライアントシークレットも提供する必要があります。

デフォルトでは、Mule Runtime Engine は US コントロールプレーンを参照するように設定されています。これらのプロパティを上書きしない場合、EU コントロールプレーンで Mule Runtime Engine の API ゲートウェイ機能が無効になります。

上書きする必要のあるプロパティは、使用している Mule Runtime Engine のバージョン (Mule 4.0 または Mule 3.x) によって異なります。

## [](#mule-4-0-の設定)Mule 4.0 の設定

`wrapper.conf`​、コマンドライン、CloudHub を使用して、Mule Runtime Engine (Mule) を設定できます。

### [](#wrapper-conf)wrapper.conf

`wrapper.conf`​ ファイルを使用して Mule Runtime Engine を設定するには、次のプロパティを変更して、​`<n>`​ を ​`wrapper.conf`​ 内で一意の整数に置き換えます。

wrapper.java.additional.<n>=-Danypoint.platform.client\_id=<environment client ID>
wrapper.java.additional.<n>=-Danypoint.platform.client\_secret=<environment client secret>
wrapper.java.additional.<n>=-Danypoint.platform.base\_uri=https://eu1.anypoint.mulesoft.com
wrapper.java.additional.<n>=-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

### [](#コマンドライン)コマンドライン

コマンドラインから Mule Runtime Engine を設定するには、Mule Runtime Engine を開始するときに次のオプションを使用します。​`./`​ は、Unix 環境にのみ適用されます。

./mule -M-Danypoint.platform.client\_id=<environment client ID> -M-
Danypoint.platform.client\_secret=<environment client secret> -M-Danypoint.platform.base\_uri=https://eu1.anypoint.mulesoft.com
-M-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

### [](#cloudhub)CloudHub

CloudHub にデプロイする場合、\[Properties (プロパティ)\] タブで次のプロパティを含めます。

anypoint.platform.client\_id=<environment client ID>
anypoint.platform.client\_secret=<environment client secret>
anypoint.platform.base\_uri=https://eu1.anypoint.mulesoft.com
anypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

## [](#mule-3-x-の設定)Mule 3.x の設定

`wrapper.conf`​、コマンドライン、CloudHub を使用して、Mule Runtime Engine (Mule) を設定できます。

### [](#wrapper-conf-2)wrapper.conf

`wrapper.conf`​ ファイルを設定するには、次のプロパティを変更して、​`<n>`​ を ​`wrapper.conf`​ 内で一意の整数に置き換えます。

wrapper.java.additional.<n>=-Danypoint.platform.client\_id=<environment client ID>
wrapper.java.additional.<n>=-Danypoint.platform.client\_secret=<environment client secret>
wrapper.java.additional.<n>=-Danypoint.platform.platform\_base\_uri=https://eu1.anypoint.mulesoft.com/apiplatform
wrapper.java.additional.<n>=-Danypoint.platform.coreservice\_base\_uri=https://eu1.anypoint.mulesoft.com/accounts
wrapper.java.additional.<n>=-Danypoint.platform.contracts\_base\_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs
wrapper.java.additional.<n>=-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

### [](#コマンドライン-2)コマンドライン

コマンドラインから Mule Runtime Engine を設定するには、Mule Runtime Engine を開始するときに次のオプションを使用します。​`./`​ は、Unix 環境にのみ適用されます。

./mule -M-Danypoint.platform.client\_id=<org client ID> -M-
Danypoint.platform.client\_secret=<org client secret> -M-Danypoint.platform.platform\_base\_uri=https://eu1.anypoint.mulesoft.com/apiplatform -M-Danypoint.platform.coreservice\_base\_uri=https://eu1.anypoint.mulesoft.com/accounts -M-Danypoint.platform.contracts\_base\_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs -M-Danypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

### [](#cloudhub-2)CloudHub

CloudHub にデプロイする場合、\[Properties (プロパティ)\] タブで次の情報を追加して、自動検出機能を有効にする必要があります。

anypoint.platform.client\_id=<environment client ID>
anypoint.platform.client\_secret=<environment client secret>
anypoint.platform.platform\_base\_uri=https://eu1.anypoint.mulesoft.com/apiplatform
anypoint.platform.coreservice\_base\_uri=https://eu1.anypoint.mulesoft.com/accounts
anypoint.platform.contracts\_base\_uri=https://eu1.anypoint.mulesoft.com/apigateway/ccs
anypoint.platform.analytics\_base\_uri=https://analytics-ingest.eu1.anypoint.mulesoft.com

## [](#関連情報)関連情報

- [EU コントロールプレーン](https://docs.mulesoft.com/jp/eu-control-plane/)
- [EU コントロールプレーンへのアクセス](https://docs.mulesoft.com/jp/eu-control-plane/platform-access-eu)