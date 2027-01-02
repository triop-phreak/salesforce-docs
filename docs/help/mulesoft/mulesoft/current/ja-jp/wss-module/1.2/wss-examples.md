---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c16b3bb82d44dfbfe1060df31702afb1e7a935191539edde6e771792b051764
title: WSS Module - 例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/wss-module/1.2/wss-examples.md
canonical_url: https://docs.mulesoft.com/jp/wss-module/1.2/wss-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 744a249927a2d2d2d70054c6cafbe5c6d3c90c02f21af4a0125c1ef43c92a7d5
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "1.2"
latest: false
---
# WSS Module - 例

次の WSS Module 例は、受信した SOAP 要求の Web サービスセキュリティ (WSS) 設定を検証する方法を示しています。

- [validate 操作の例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples)
    
    - [メッセージ復号化の例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#decrypt)
    - [UsernameToken の検証例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#usernameToken)
        
        - [LDAP 認証](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#ldap-validate)
        - [証明書による認証](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#username-password)
    - [署名の検証例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#signature)
        
        - [トラストストア](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#validate-trustore-signature)
        - [バイナリセキュリティトークン](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#validate-binary-security-token)
        - [X.509 Certificate (X.509 証明書)](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#validate-x509-certificate)
    - [タイムスタンプの検証例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#timestamp)
    - [SAML の検証例](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#saml)
        
        - [署名付き SAML](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#signed-saml)
        - [未署名の SAML](https://docs.mulesoft.com/jp/wss-module/1.2/validate-wss-examples#unsigned-saml)

次の WSS Module 例は、送信する SOAP 応答に Web サービスセキュリティ (WSS) 設定を適用する方法を示しています。

- [Apply 操作の例](https://docs.mulesoft.com/jp/wss-module/1.2/apply-wss-examples)
    
    - [暗号化の例](https://docs.mulesoft.com/jp/wss-module/1.2/apply-wss-examples#encrypt)
    - [署名の例](https://docs.mulesoft.com/jp/wss-module/1.2/apply-wss-examples#signature)
    - [暗号化と署名の例](https://docs.mulesoft.com/jp/wss-module/1.2/apply-wss-examples#encryption-signing-certificate)

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)