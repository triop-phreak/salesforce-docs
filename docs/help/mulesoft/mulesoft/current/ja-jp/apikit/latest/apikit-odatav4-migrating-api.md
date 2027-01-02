---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c7fbb274c86357bfedb135398aae2902243b01bd3a3bcab41aa713cab0ee710
title: Untitled | MuleSoft ドキュメントHomepageHomepage
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/apikit/latest/apikit-odatav4-migrating-api.md
canonical_url: https://docs.mulesoft.com/jp/apikit/latest/apikit-odatav4-migrating-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e06dfd8d226553e42b236a83ce2b528d2896f89323129bf7dcba9730bf628cf7
description: MuleSoft Documentation Site
products:
  - APIkit
release: 4.x
latest: true
---
## [](#raml-odata-v2-api-から-csdl-odata-v4-api-への変換)RAML OData v2 API から CSDL OData v4 API への変換

以前の APIkit OData 拡張を使用していた場合、​`odata.raml`​ ファイルを ​`odata.csdl.xml`​ ファイルに自動的に変換することで、OData v2 API の型定義を再利用して OData v4 API をスキャフォールディングできるようになりました。

Studio で ​`odata.raml`​ ファイルを右クリックして ​**\[Mule\]**​ > ​**\[Generate CSDL file (CSDL ファイルを生成)\]**​ を選択します。

![Package Explorer で OData ファイルを右クリックすると、Mule セクションの \*\[Generate CSDL file (CSDL ファイルを生成)\]\* オプションが強調表示されます](_images/generate-csdl-file.png)

APIkit によって、​**api**​ フォルダーに ​`odata.csdl.xml`​ ファイルが生成されます。

![\*Package Explorer\* で \*api\* フォルダー内の新しい \*odata.csdl.xml\* ファイルが強調表示され、変換後の \*odata.csdl.xml\* ファイルの XML コードが強調表示されます](/mulesoft/current/ja-jp/apikit/latest/_images/csdl-xml.png)