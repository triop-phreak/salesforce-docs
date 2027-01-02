---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 01dd228f2419b0322053dab91245276fc8bbe2de377999ec55fed3dd13b1ed21
title: Mule への TLS コンテキストの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/secret-group-add-tls-context.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/secret-group-add-tls-context
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cd4e7783642f3da23c56cb5a00bfc07b8477086377e83792b359a77df06efb76
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# Mule への TLS コンテキストの追加

シークレットグループを作成したら、トランスポートレイヤーセキュリティ (TLS) コンテキストを追加して、Mule 4 プロキシへのインバウンドトラフィックを暗号化できます。TLS コンテキストを追加すると、TLS コンテキストで使用する暗号化を選択できます。

HTTPS API プロキシを設定するときに、シークレットマネージャーに保存した TLS コンテキストを使用できます。

## [](#tls-コンテキストを追加する)TLS コンテキストを追加する

TLS コンテキストをシークレットグループに追加するには、名前、対象、セキュリティ情報、バージョン、キーストア、および必要に応じてトラストストアを指定します。

1. **\[Secret Groups (シークレットグループ)\]**​ リストビューで、TLS コンテキストを追加するシークレットグループを選択します。
2. 左側のメニューで ​**\[TLS Context (TLS コンテキスト)\]**​ を選択し、​**\[Add TLS Context (TLS コンテキストを追加)\]**​ をクリックします。
3. \[Create TLS Context (TLS コンテキストを作成)\] 画面で、必要な情報を追加します。
    
    - **Name (名前)**  
        TLS コンテキストの名前を入力します。
    - **Target (対象)**  
        **\[Mule\]**​ を選択し、TLS コンテキストを Mule 4 ベースの API プロキシの SSL 検証として使用します。 TLS コンテキストを Mule 4 ベースの API プロキシの SSL 検証として使用します。
    - **TLS Version (TLS バージョン)**  
        デフォルトでは、TLS 1.2 が選択されています。TLS 1.1 を選択すると、両方のバージョンをサポートできます。
    - **Keystore (キーストア)**  
        ドロップダウンリストから、TLS コンテキストを保存するキーストアを選択します。
    - **Truststore (トラストストア)**  
        必要に応じて、クライアントが信頼する証明書を保存するためにトラストストアを使用している場合、TLS コンテキストを追加するトラストストアを選択します。  
        TLS コンテキストの \[Target (対象)\] の値が ​**\[Mule\]**​ の場合、証明書の検証を行わない場合は ​**\[Insecure (安全ではない)\]**​ を選択できます。
    - **Expiration Date (有効期限 (日))**  
        必要に応じて、証明書の有効期限を選択します。
4. 必要に応じて、TLS コンテキストの​[暗号化を選択](https://docs.mulesoft.com/jp/anypoint-security/cipher-suites)​します。
5. **\[Save (保存)\]**​ をクリックします。

## [](#関連情報)関連情報

- [シークレットグループの作成](https://docs.mulesoft.com/jp/anypoint-security/asm-secret-group-creation-task)