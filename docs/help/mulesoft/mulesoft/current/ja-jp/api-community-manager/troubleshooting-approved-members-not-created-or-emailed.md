---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42332529c51bfb396dc4638391ddd6b942611e7a5b810665b996d72d068a2391
title: 承認済みメンバーが作成されない、または承認済みメンバーにメールが送信されない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-approved-members-not-created-or-emailed.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-approved-members-not-created-or-emailed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12aec90351776da2d1416535cc09a21abc7ce48027bed9927a7f31bf844454d3
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# 承認済みメンバーが作成されない、または承認済みメンバーにメールが送信されない

Winter '20 Salesforce 組織でメンバー承認ワークフローがアクティブなときに、メンバーを承認して画面を更新すると、そのメンバーがリストから削除されて新規ユーザーの作成や新規ユーザーメールの送信が行われない場合、承認者の言語を​`英語`​に設定するか、承認者の言語を追加します。

承認者の言語を英語に設定するには、​`SelfRegister`​ コンポーネントで承認者ユーザーを設定し、ロケールを​`英語`​に設定します。

承認者の言語を追加する手順は、次のとおりです。

1. Salesforce の \[設定\] を開きます。
2. \[会社の設定\] を開きます。
3. \[言語設定\] を開きます。
4. エンドユーザー言語を有効にするか、プラットフォーム専用言語を有効にするか、その両方を有効にすることで、適切な言語とロケールを有効にします。
5. 承認者のユーザープロファイルに一致する言語を表示言語のリストに追加します。