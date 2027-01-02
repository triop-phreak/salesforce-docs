---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d4dce789154f6c57f631952773085d7a4ae5ba85133bb2642d47b679f3213cc
title: Anypoint Enterprise Security (AES) の機能の移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/migration-aes.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-aes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6399e4c3f54764aa0070642115c20f20175842348dd7f991acb7ecc7d0577ddd
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
# Anypoint Enterprise Security (AES) の機能の移行

Mule 4 では、Anypoint Enterprise Security Module が次の各種のモジュールに分割されました。

- [Cryptography Module](https://docs.mulesoft.com/jp/mule-runtime/4.4/securing#cryptography-module)​ - Mule 3 の Cryptography Module と Signature Module の代わりに導入されました。
- [Secure Configuration Properties Module](https://docs.mulesoft.com/jp/mule-runtime/4.4/secure-configuration-properties)​ - Mule 3 のセキュアプロパティプレースホルダーの代わりに導入されました。
- [Validation Module](https://docs.mulesoft.com/jp/validation-connector/latest/)​ - Mule 3 Filters Module の機能が組み込まれています。
- [OAuth2 プロバイダー](https://docs.mulesoft.com/oauth2-provider-module/latest/oauth2-provider-module-reference)​ - Mule 3 の OAuth2 プロバイダーの代わりに導入されました。

Mule 4 への移行方法についての詳細は、上記の各モジュールのドキュメントを参照してください。