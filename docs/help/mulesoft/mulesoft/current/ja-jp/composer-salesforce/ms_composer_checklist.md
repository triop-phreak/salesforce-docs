---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89b093b84d405a78a796240e15855aa12d5c48f1ff7bc71a555de24e0d0470d1
title: コンポーザーの準備チェックリスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_checklist.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 563efe47bafacfbc471c9556c836924cf3893d4b17cc2e5ce89943d5ab247a94
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# コンポーザーの準備チェックリスト

フローをビルドする前に、必要な情報をまとめます。

- すべてのデータ取得元またはデータ取得先のユーザー名、パスワード、およびこれらのログイン情報を送信する URL。 このユーザーは、使用する予定のデータへのアクセス権が必要です。
- フローのトリガー: 「a Google Sheet row is updated when I add a new Salesforce contact (新しい Salesforce 取引先責任者の追加時に Google スプレッドシートの行を更新)」などのイベント、または「every fifteen minutes (15 分ごと)」などの期間。
- データの移動と変換に必要なすべてのステップとすべてのロジックの順序付きリスト:
    
    - どのレコード、行、またはその他のデータにアクセスする必要があるか?
    - 何をしようとしているか? 次に例を示します。
        
        - 変更を取得してコピーする
        - データの構造または型を変換する
        - ある取得元の情報を別の取得元の情報に追加する
    - 「owned by (所有者)」や「updated after (次の日付より後に更新)」などの条件に基づいて一部のレコードを除外するか?

もちろん、この情報の一部が不確かな場合でも、コンポーザーを使用できます。 プロセス自動化の主要な構成要素であるフローは、アクティブ化するまで機能しません。 作成中に変更できるため、気軽にお試しください。

include:composer::\_partials/see-also.adoc\[\]