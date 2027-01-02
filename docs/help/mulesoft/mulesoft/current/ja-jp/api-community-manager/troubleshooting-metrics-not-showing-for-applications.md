---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c8ea87c58a9b3a3380cc03f0cad6a20411cb0b32a97affbb637b9e7235a45da
title: アプリケーションのメトリクスが表示されない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-metrics-not-showing-for-applications.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-metrics-not-showing-for-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2ebfb558d19d04a4dbdf99d4aa541cb1c60d76158108e89e7597ce79205cf30b
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# アプリケーションのメトリクスが表示されない

**\[My Applications (マイアプリケーション)\]**​ の詳細ページにクライアントアプリケーションのメトリクスが表示されない場合、メトリクスを表示するための適切な権限がない可能性があります。​**「Monitoring Viewer (Monitoring 閲覧者)」**​権限があることを確認してください。

1. Anypoint Platform にログインし、​**\[Access Management (アクセス管理)\]**​ に移動します。
2. **\[Teams (チーム)\]**​ を選択し、​**\[Community Users (コミュニティユーザー)\]**​ を選択します。
3. **\[Permissions (権限)\]**​ タブを選択してビジネスグループを見つけ、​**\[Edit (編集)\]**​ をクリックします。
4. **\[Monitoring Viewer (Monitoring 閲覧者)\]**​ がリストにない場合は、​**\[Done (完了)\]**​ をクリックします。
5. **\[Add permissions (権限を追加)\]**​ をクリックし、​**\[Anypoint Monitoring\]**​ > ​**\[Monitoring Viewer (Monitoring 閲覧者)\]**​ を選択します。
6. **\[Next (次へ)\]**​ をクリックします。
7. 適用するビジネスグループを選択して、​**\[Next (次へ)\]**​ をクリックします。
8. **\[Add Permissions (権限を追加)\]**​ をクリックします。