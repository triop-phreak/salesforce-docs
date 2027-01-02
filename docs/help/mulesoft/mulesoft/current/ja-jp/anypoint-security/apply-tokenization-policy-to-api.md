---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbd086ef45f55bd91dd2d65f791b55feead7ceedabb4bee62395b2aa92b62f24
title: API ゲートウェイへのトークナイゼーションポリシーの適用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/apply-tokenization-policy-to-api.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/apply-tokenization-policy-to-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7244bb076d5b47ba22bb4e5f584058cac73eb02b48f93303d2f26880b65f3fc0
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# API ゲートウェイへのトークナイゼーションポリシーの適用

このトークナイゼーション実装では、Edge と Mule アプリケーション間の仲介役として機能する Mule 4 の API ゲートウェイ機能にトークナイゼーションポリシーを適用します。このケースのトークナイゼーションサービスは暗黙的で、API ゲートウェイとの内部インテグレーションを介して使用できるようになります。

## [](#前提条件)前提条件

トークナイゼーションサービスのこの実装を設定し、使用するには、以下が必要です。

- API Manager でポリシーを管理する権限。  
    [「環境にアクセスするための権限の付与」](https://docs.mulesoft.com/jp/api-manager/latest/environment-permission-task)​を参照してください。
- トークナイゼーションサービスを管理する権限。  
    [「トークナイゼーション権限の付与」](https://docs.mulesoft.com/jp/anypoint-security/grant-tokenization-permissions)​を参照してください。

## [](#トークナイゼーションポリシーを適用する)トークナイゼーションポリシーを適用する

トークナイゼーションサービスポリシーが API ゲートウェイに直接適用されている場合、トークナイゼーション RAML を使用しなくても、トークナイゼーションサービスを公開できます。Mule アプリケーションがプロキシとして機能するように API ゲートウェイをセットアップするだけで済みます。

API ゲートウェイにトークナイゼーションポリシーを適用する手順は、次のとおりです。

1. [VM/ベアメタルの Runtime Fabric のインストールの開始](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm).
2. Runtime Fabric で​[インバウンドトラフィックを有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)​します。
3. [トークナイゼーション形式を作成](https://docs.mulesoft.com/jp/anypoint-security/tokenization-formats)​します。
4. [トークナイゼーションサービスを作成](https://docs.mulesoft.com/jp/anypoint-security/create-tokenization-service)​します。
5. API Manager で、Mule アプリケーションがプロキシとして機能するように ​[API ゲートウェイをセットアップ](https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-config-autodiscovery-mule4)​します。  
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">API ゲートウェイバージョン 4.0 以降を使用する必要があります。API を実装する Mule アプリケーションはどのバージョンでも問題ありません。</td></tr></tbody></table>
6. API ゲートウェイを設定したら、API Manager で、​**\[Apply New Policy (新規ポリシーを適用)\]**​ をクリックして、適用するトークナイゼーションサービスポリシーを選択します。  
    **\[Policies (ポリシー)\] > \[Tokenization (トークナイゼーション)\]**​ に使用可能な​[トークナイゼーションサービスポリシー](#api-manager::policy-mule4-tokenization.adoc)​が表示されます。 これで、トークナイゼーションサービスを使用して、要求ペイロードや応答ペイロードをトークナイズおよびデトークナイズできるようになります。

## [](#関連情報)関連情報

- [トークナイゼーションポリシー](#api-manager::policy-mule4-tokenization.adoc)
- [Tokenization (トークナイゼーション)](https://docs.mulesoft.com/jp/anypoint-security/tokenization)
- [トークナイゼーションサービスの設定](https://docs.mulesoft.com/jp/anypoint-security/tokenization-example)