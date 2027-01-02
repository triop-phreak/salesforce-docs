---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ac98c2943d92bd75d2238f0035d35b82e0efb28f1e4ca9b51da027b68288291
title: AS2 署名と暗号化アルゴリズム
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/as2-endpoints-algorithms.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/as2-endpoints-algorithms
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7a7427b571943431fd00a51e28f09371763ca48230a1f9ac6038411168926a20
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# AS2 署名と暗号化アルゴリズム

Partner Manager からデプロイされる AS2 エンドポイントでは、以下の署名および暗号化アルゴリズムがサポートされます。

- Signature algorithm (署名アルゴリズム)
    
    - `UNSIGNED (Default)`
    - `MD5`
    - `SHA1`
    - `SHA224`
    - `SHA256`
    - `SHA384`
    - `SHA512`
- Encryption algorithm (暗号化アルゴリズム)
    
    - `UNENCRYPTED (Default)`
    - `AES128_CBC`
    - `AES128_CCM`
    - `AES128_GCM`
    - `AES192_CBC`
    - `AES192_CCM`
    - `AES192_GCM`
    - `AES256_CBC`
    - `AES256_CCM`
    - `AES256_GCM`
    - `AES256_WRAP`
    - `CAST5`
    - `DES_EDE3`
    - `RC2`

## [](#関連情報)関連情報

- [エンドポイント](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)
- [エンドポイントの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-endpoint)