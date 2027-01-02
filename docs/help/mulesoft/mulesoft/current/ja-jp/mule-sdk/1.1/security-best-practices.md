---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cf8daf2784d60a5dcb8428a2caedbba8305148d2e71e2f04b2e5bc70393e99f9
title: セキュリティ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/security-best-practices.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/security-best-practices
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ebf2d5a56159d5a3865f846f37a8400110773ec44cd315e966c935b2ae763c1a
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# セキュリティ

モジュールは、すべての標準的なセキュリティのベストプラクティスに準拠する​**必要があります**​。

特に、以下について特に考慮す​**べきです**​。

- XXE 攻撃から保護してください。
- 信用されていない配信元からの情報は常に検疫してください。
- ローカルファイルシステムからファイルを読み取るときは、ホスト環境のシークレットにアクセスしたり、パス走査を有効にしたりしないでください。
- 可能であれば CSRF トークンを使用してください。
- データベースに対してクエリを実行するときは、PreparedStatement クラスを正しく使用して SQL インジェクション攻撃を回避してください。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Mule SDK 開発のベストプラクティス](https://docs.mulesoft.com/mule-sdk/latest/best-practices)