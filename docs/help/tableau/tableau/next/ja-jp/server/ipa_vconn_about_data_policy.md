---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c45ebfe29f312e6835e0a79d9622629d754aa1db1ccf48ea6436a0a2aeb612
title: データ ポリシーについて
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b4afedd710e3459edc53ce7d3b4e98acb55fafb51a52db380d5bdb9a8a2e27e
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# データ ポリシーについて

接続内の 1 つまたは複数のテーブルに行レベルのセキュリティを適用するには、データ ポリシーを使用します。データ ポリシーは、ライブ接続と抽出接続の両方に適用されます。

データ ポリシーには、3 つの主要な要素があります。

![データ ポリシーの 3 つのコンポーネントの例](/tableau/next/ja-jp/server/ja-jp/Img/ipa_vconns_policy_components.png)

1. ポリシー テーブルと呼ばれる、適用対象のテーブル。これらはフィルターされるテーブルです。
2. マッピングされた列。テーブル間の関係 (たとえば、資格テーブルとファクト テーブル間の関係)、およびテーブル列とポリシー列間の関係を定義するものです。ポリシー列は、データのフィルターに使用される列です。
3. ポリシー条件。クエリの実行時にすべての行に対して評価される式です。真の場合、行はクエリに表示されます。

開始するには、![\[Create New Policy (新しいポリシーの作成)\] ボタンをクリックします](Img/ipa_Create_New_Policy_btn.png) をクリックします。

[完全なトピックを読む](https://help.tableau.com/current/server/ja-jp/dm_vconn_create_rlspolicy.htm)

## 関連タスク

[仮想接続エディターについて](https://help.tableau.com/v0.0/server/ja-jp/ipa_vconn_about_editor.htm)

[テーブルを接続に追加する](https://help.tableau.com/v0.0/server/ja-jp/ipa_vconn_add_tables.htm)

[データ ポリシーの作成とテスト](https://help.tableau.com/v0.0/server/ja-jp/ipa_vconn_create_data_policy.htm)

必要なものが見つかりませんか?

オンラインで「[すべての Tableau ヘルプ](https://www.tableau.com/ja-jp/support/help)」を確認してください。