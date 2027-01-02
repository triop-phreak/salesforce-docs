---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5e70f6428954838cbc48e9466f332a0f8cbaf869f0c70072c3f83efa1bded444
title: Mule 3 アプリケーションでの Mule ゲートウェイの API 自動検出の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/mule-gateway-config-autodiscovery-mule3.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule3
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 344aadd30b108584616a6f4691c4ee79018052c8eedead96f939772892b24529
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# Mule 3 アプリケーションでの Mule ゲートウェイの API 自動検出の設定

Mule 3.x アプリケーションで API Autodiscovery を設定するには、次の要件を満たす必要があります。

## [](#api-manager-で-api-を使用できるようにする)API Manager で API を使用できるようにする

Mule アプリケーションとペアにする API は、API Manager で使用できる必要があります。  
次のどちらかで対応してください。

- Exchange に API をパブリッシュして、そこから API Manager にインポートする。  
    [「Exchange から API を管理する方法」](#api-manager::manage-exchange-api-task.adoc)​を参照してください。
- マシンから直接インポートする。  
    詳細は、​[「API インスタンスをインポートする方法」](https://docs.mulesoft.com/jp/api-manager/latest/import-api-task)​を参照してください。

![Calculator の Web Service Definition Language (WSDL) の自動検出 API 参照名およびバージョン](/mulesoft/current/ja-jp/mule-gateway/_images/api-name-version-autodiscovery.png)

API Manager は、上記のタスクで生成した API 参照名とバージョンを公開します。  
これらの API 参照名とバージョンは、アプリケーションとペアにする API を識別するために Autodiscovery 要素で必要になります。

## [](#mule-runtime-で-anypoint-platform-組織のログイン情報を設定する)Mule Runtime で Anypoint Platform 組織のログイン情報を設定する

Mule アプリケーションで Autodiscovery を使用するには、Anypoint Platform のログイン情報がすでに設定されている状態で Runtime を開始する必要があります。  
デプロイメント対象に基づいて組織のログイン情報を設定する方法については、​[「Mule Runtime 3 の組織のログイン情報の設定」](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-org-credentials-mule3)​を参照してください。

## [](#mule-アプリケーションでの-autodiscovery-要素の設定)Mule アプリケーションでの Autodiscovery 要素の設定

Mule アプリケーションのコード内で、​`api-gateway:auto-discovery`​ 要素を設定する必要があります。  
Autodiscovery 要素は、API Manager のペアにする特定の API を参照します。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">API のプロキシエンドポイントを設定している場合、自動生成されたプロキシは Autodiscovery 要素で適切に設定されます。</td></tr></tbody></table>

XML 要素

```xml
<api-platform-gw:api
  apiName="${apiName}" (1)
  version="${apiVersion}" (2)
  flowRef="proxy" (3)
  apikitRef="api-config"/> (4)
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>UUID (API Manager によって API に割り当てられたグループ ID と Exchange アセット ID) を使用して ​<code>${apiName}</code>​ を設定します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>API バージョン (API Manager によって API に割り当てられたバージョン名とインスタンス ID または表示ラベル) を使用して ​<code>${apiVersion}</code>​ を設定します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>API Manager の API とペアにするフローを参照するように ​<code>flowRef</code>​ 要素を設定します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>APIkit を使用する場合、リソースレベルでポリシーを適用するには、この値を設定する必要があります。そのようにしないと、ポリシーがリソースレベルで機能しません。</td></tr></tbody></table>

`${apiName}`​ および ​`${apiVersion}`​ を特定の値に置き換えるか、キー - 値形式 (​`apiName=[your-specific-value]`​) で値を定義する ​`config.properties`​ ファイルを作成して、この設定の ​`${apiName}`​ および ​`${apiVersion}`​ として参照できます。

これは、Anypoint Studio の UI を使用して設定することもできます。

1. 既存のフローで、Mule 設定ファイルエディターの \[Global Elements (グローバル要素)\] タブを選択します。
2. \[Create (作成)\] ボタンをクリックし、API Autodiscovery グローバル要素を探します。
    
    ![\[API Autodiscovery\] が選択済みになっている \[Choose Global Type (グローバル種別を選択)\] ウィンドウ](_images/autodis-cerate-global2.png)
3. APIname、バージョン、フロー参照を設定します。
    
    ![自動検出設定を定義できるフォーム](/mulesoft/current/ja-jp/mule-gateway/_images/autodis-choose-global2.png)
    
    `${apiName}`​ および ​`${apiVersion}`​ 値を使用して、​`config.properties`​ ファイルから参照することもできます。

アプリケーションで要素が定義され、Anypoint Platform のログイン情報でランタイムが設定されたら、Mule Runtime は、API Manager で定義された API 設定を自動的に追跡して最新の状態に保ちます。

## [](#関連情報)関連情報

- [Mule ゲートウェイの API 自動検出の概念の確認](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-autodiscovery-overview)