---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 878ff4d26a7d9127a0c6ea74bf4fb4450811948939a2a7710d231648b4518ca2
title: メッセージフローランタイムテンプレートのアップグレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/upgrade-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/upgrade-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bdcaee30e4559190e535f8a82a21f9db31a1cc008fa28e0bbe2ad78b36f8984b
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフローランタイムテンプレートのアップグレード

Anypoint Partner Manager は、事前に構築されているテンプレートを使用して B2B メッセージフロー設定を汎用ランタイムアプリケーションに変換します。これらのテンプレートが更新されたら、メッセージフローで更新後のテンプレートを使用することで、パートナーのエコシステムとの統合を強化する新しい機能を利用できるようになります。

Partner Manager に関連するランタイムテンプレートは次のタイミングでアップグレードされます。

- 新しい機能が追加された
- 環境が依存しているコンポーネント (コネクタバージョンなど) がアップグレードされた
- セキュリティの脆弱性が修復された
- 機能やパフォーマンスの欠陥がテンプレートで解決された
- フローの最適化が実装された

新しいランタイムテンプレートが使用可能になったら、使用可能な新しいバージョンがあることを示すツールチップが ​**\[Manage deployments (デプロイメントを管理)\]**​ ボタンに表示されます。

新機能を利用するには、​**\[Manage deployments (デプロイメントを管理)\]**​ をクリックし、​**\[Upgrade deployments (デプロイメントをアップグレード)\]**​ を選択し、これらのアクションの影響を理解したことを確認してから、​**\[Confirm (確認)\]**​ をクリックします。

デプロイメントをアップグレードすると、新機能やバグ修正を含む最新のテンプレートバージョンでランタイム内のすべての Mule アプリケーションが更新されます。

すべてのメッセージフローの更新が完了するまでには、環境のメッセージフロー設定やランタイムアプリケーションの数によって数分かかることがあります。アップグレード処理中に既存のメッセージフローは中断されずに続行します。

本番環境をアップグレードする前に、本番以外の環境をアップグレードして、一部のメッセージフローで変更内容をテストしてください。

## [](#関連情報)関連情報

- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)