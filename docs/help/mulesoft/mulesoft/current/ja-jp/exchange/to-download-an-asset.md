---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94bafbd28b9a703bae9c1bc41d1aad011472e3784e98a496d443e89d46cad422
title: アセットのダウンロード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-download-an-asset.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-download-an-asset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a3d737db662741022653b6c90b3f6a4d96dc4d6063296639eca9391a515ed12
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# アセットのダウンロード

ダウンロードでは、アセットのコピー、またはカスタムアセットの場合は作成時にアセットに添付された省略可能なファイルをダウンロードできます。

REST アセットを作成したら、Exchange によって Mule 3 Connector と Mule 4 Connector が生成されます。Exchange では、RAML アセットの OAS 2.0 バージョンと、OAS 2.0 および OAS 3.0 アセットの RAML バージョンも生成されます。新しい REST アセットを作成してからそれらのアセットが \[Download (ダウンロード)\] メニューに表示されるまで、数分かかることがあります。

REST アセットの名前、説明、表示ラベル、またはカテゴリを変更すると、Exchange は生成されたコネクタでこれらの属性を更新します。

[2019 年 1 月 12 日](https://docs.mulesoft.com/jp/release-notes/exchange/anypoint-exchange-release-notes#january-2019)​以降にパブリッシュされたすべての OAS アセットの RAML バージョンと、その日付以降にパブリッシュされたすべての RAML アセットの OAS 2.0 バージョンは自動的に生成されています。これらのいずれかのバージョンが含まれていない古いアセットがある場合、アセットをダウンロードしてから再度アップロードすれば、すべてのバージョンを生成できます。

アセットの詳細ペインから ​**\[Download (ダウンロード)\]**​ をクリックします。

結果はファイルの種類によって異なります。

- REST API RAML
    
    \[As RAML (RAML として)\] を選択した場合、元の RAML ファイルが zip ファイルとしてダウンロードされます。\[As OAS (OAS として)\] を選択した場合、API 仕様が OAS 2.0 形式の仕様の JSON ファイルを含む zip ファイルとしてダウンロードされます。\[As Mule 4 connector (Mule 4 Connector として)\] を選択した場合、Studio 7 Mule プロジェクトに追加できる jar ファイルとしてダウンロードされます。\[As Mule 3 connector (Mule 3 Connector として)\] を選択した場合、Studio 6 Mule プロジェクトに追加できる zip ファイルとしてダウンロードされます。
- REST API OAS
    
    \[As RAML (RAML として)\] を選択した場合、API 仕様がその仕様の RAML ファイルを含む zip ファイルとしてダウンロードされます。\[As OAS (OAS として)\] を選択した場合、元の JSON 形式または YAML 形式のファイルを含む zip ファイルとしてダウンロードされます。\[As Mule 4 connector (Mule 4 Connector として)\] を選択した場合、Studio 7 Mule プロジェクトに追加できる jar ファイルとしてダウンロードされます。\[As Mule 3 connector (Mule 3 Connector として)\] を選択した場合、Studio 6 Mule プロジェクトに追加できる zip ファイルとしてダウンロードされます。
- SOAP API WSDL
    
    WSDL ファイルとしてダウンロードされます。
- Connector (コネクタ)
    
    jar ファイルとしてダウンロードされます。
- Template (テンプレート)
    
    jar または zip ファイルとしてダウンロードされます。
- 例
    
    zip ファイルとしてダウンロードされます。
- ポリシー
    
    **\[As Mule policy (Mule ポリシーとして)\]**​ を選択した場合、Exchange でポリシーが JAR ファイルとしてダウンロードされます。​**\[As Policy definition (ポリシー定義として)\]**​ を選択した場合、Exchange で定義 YAML ファイルがダウンロードされます。
- Custom (カスタム) (ファイルあり)
    
    アップロードしたファイルと同じ形式のファイルがアプリケーション名に基づくファイル名でダウンロードされます。
    
    たとえば、Inventory Distribution (在庫物流) プロジェクトのテキストファイルをアップロードした場合、​`inventory-distribution.txt`​ がダウンロードされます。
- Custom (カスタム) (ファイルなし)
    
    **\[Download (ダウンロード)\]**​ ボタンは表示されません。
- API グループ
    
    **\[Download (ダウンロード)\]**​ ボタンは表示されません。