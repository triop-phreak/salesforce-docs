---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2f9b0363416b707349a9e077e614d5963a9050673d57ffd7625312bac07f25f1
title: コンポーザーフローのテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_test_flow.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_test_flow
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88c092e8e24a6c24e16bca0d3441f86c799b248ccbe4c507bf74fbe0cf6a2f7f
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# コンポーザーフローのテスト

フローの作成中にテストすることで、アクティベーション前にフローの各ステップと各項目のマッピングが正常に機能することを確認できます。頻繁に検証することで、フローの効果に関するほぼリアルタイムのフィードバックが得られ、作成中にエラーを修正できるようになります。

テストでは、1 つのレコードを処理してテストします。すべてのレコードを処理するにはフローをアクティブ化する必要があります。

フローをテストするときは、次の点に注意してください。

- トリガーステップが必須です。
- テストは、エラーで停止するか手動で終了しなかった場合、10 分後に自動的に終了します。
- フロー全体が実行され、テストされます。

フローをテストするときは、次の手順を実行します。

- 無効なアカウントを使用して、Sandbox 環境でフローを作成してフローをテストします。
- サンプルまたはダミーレコードを使用してフローをテストします。
- テストがタイムアウトになる場合は、処理するレコード数を制限することを検討してください。

フローをテストする手順は、次のとおりです。

1. コンポーザーのフローリストで、テストするフローをクリックして ​**\[Edit (編集)\]**​ をクリックします。
2. **\[Test (テスト)\]**​ をクリックします。  
    テストが完了すると、コンポーザーによって通知されます。テストの実行結果がカードに表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">トラブルシューティングのためにサポートに連絡する必要がある場合は、レンチアイコンをクリックして ​<strong>[Export (エクスポート)]</strong>​ を選択することで、フローを JSON ファイルとしてエクスポートし、フローを共有できます。</td></tr></tbody></table>

include:composer::\_partials/see-also.adoc\[\]