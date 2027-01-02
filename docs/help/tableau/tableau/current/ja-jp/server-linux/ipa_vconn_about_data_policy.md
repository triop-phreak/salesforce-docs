---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c6cffce4c8a5ea06f2c1196b4b69174466f6502b955331ba95b5ee6394dbeea
title: データ ポリシーについて
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59d42c8eedce7446fb22d257b6a9bd21e2061aa3ef4803790223eafe0464ddc5
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[メイン コンテンツに進む](#main-content)

# データ ポリシーについて

接続内の 1 つまたは複数のテーブルに行レベルのセキュリティを適用するには、データ ポリシーを使用します。データ ポリシーは、ライブ接続と抽出接続の両方に適用されます。

データ ポリシーには、3 つの主要な要素があります。

![データ ポリシーの 3 つのコンポーネントの例](/tableau/current/ja-jp/server-linux/ja-jp/Img/ipa_vconns_policy_components.png)

1. ポリシー テーブルと呼ばれる、適用対象のテーブル。これらはフィルターされるテーブルです。
2. マッピングされた列。テーブル間の関係 (たとえば、資格テーブルとファクト テーブル間の関係)、およびテーブル列とポリシー列間の関係を定義するものです。ポリシー列は、データのフィルターに使用される列です。
3. ポリシー条件。クエリの実行時にすべての行に対して評価される式です。真の場合、行はクエリに表示されます。

開始するには、![\[Create New Policy (新しいポリシーの作成)\] ボタンをクリックします](Img/ipa_Create_New_Policy_btn.png) をクリックします。

[完全なトピックを読む](https://help.tableau.com/current/server-linux/ja-jp/dm_vconn_create_rlspolicy.htm)

## 関連タスク

[仮想接続エディターについて](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_about_editor.htm)

[テーブルを接続に追加する](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_add_tables.htm)

[データ ポリシーの作成とテスト](https://help.tableau.com/current/server-linux/ja-jp/ipa_vconn_create_data_policy.htm)

必要なものが見つかりませんか?

オンラインで「[すべての Tableau ヘルプ](https://www.tableau.com/ja-jp/support/help)」を確認してください。