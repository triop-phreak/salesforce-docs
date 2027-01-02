---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 90ebad1b3c59a113c343512b51fba6927e7a4c47fa071b34d31695223b0ff2c6
title: 制限事項
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/limitations.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/limitations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74f75e4ade422e05bc8c8be3532a062970d6f93b51fcae9bf4f21c05befc755c
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# 制限事項

このリリースには次の制限事項があります。

- API Experience Hub ではプラットフォームキャッシュを使用しません。
- API Experience Hub はメイン組織レベルでのみ機能します。
- Salesforce 組織を複数の Anypoint 組織に接続することはできません。
- Salesforce 組織ごとに複数のポータルはサポートされていません。
- API Portal に含めることができる API は最大 350 個です。
    
    API Experience Hub の \[Access Management (アクセス管理)\] で作成された標準のチームの権限は変更しないでください。API Portal に追加された各アセットでは 2 つの権限が使用され、\[Access Management (アクセス管理)\] にはチームごとに 1000 個の権限の制限があります。
- API グループは使用できません。
- API Experience Hub は、モバイルデバイスでの使用は保証されていません。一部の機能はモバイルデバイスで動作しますが、API Console などの一部の機能は動作しません。
- IP 制限はサポートされていません。詳細は、​[「トラブルシューティング」](https://docs.mulesoft.com/jp/api-experience-hub/troubleshooting)​セクションを参照してください。
- 入力規則は、Salesforce リンクプロセス中に作成される標準オブジェクトには適用できません。詳細は、​[「トラブルシューティング」](https://docs.mulesoft.com/jp/api-experience-hub/troubleshooting)​セクションを参照して回避策を確認してください。
- 既存のユーザーはセルフ登録できません。ポータルにアクセスするには、ID プロバイダーを使用する必要があります。
- 保留中のユーザー登録要求の最大数は 500 です。詳細は、​[「ユーザーの管理」](https://docs.mulesoft.com/jp/api-experience-hub/managing-users)​を参照してください。
- コミュニティポータルのデフォルト名 API Experience Hub は変更できません。ポータルの名前を変更すると、設定でエラーが発生します。
- API Experience Hub では API の名前を変更できません。
- API Experience Hub Lightning カスタムコンポーネントは英語のみをサポートしています。詳細は、[API Experience Hub Lightning コンポーネント](https://docs.mulesoft.com/jp/api-experience-hub/api-experience-hub-lightning-components)を参照してください。