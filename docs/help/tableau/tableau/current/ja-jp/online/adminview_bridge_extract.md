---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ea14c51f3cd0aa48f78b637b5c601cb50243bc9e63e3ec738ef5d0c12a6c821
title: Bridge の抽出
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17c4f99bc21e75380aabb81c726cb939f62532a7c460073a2b5bb5e722048b46
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge の抽出

\[Bridge の抽出\] 管理ビューでは、過去 30 日分の Tableau Bridge による抽出の更新アクティビティを取り込みます。

![折れ線グラフには、時間の経過に伴う抽出の更新が表示され、2 番目のグラフには、理由別の抽出失敗の数が表示されています。](/tableau/current/ja-jp/online/ja-jp/Img/adminview_bridge_extracts.png)

あらかじめ組み込まれているこの管理ビューでは、サイトに登録された単独またはすべての Bridge クライアントが実行する更新について、サイト管理者の次のような疑問を解決する際に役立ちます。

- **エラーの割合:** 更新が成功または失敗する頻度は? 更新が失敗する場合、その理由は?
- **行われた要求:** スケジュールされる更新の数は?
- **経過時間:** 更新に要する時間は?
- **飽和状態:** 各クライアントのビジーの度合は?

ビューは、クライアント名、抽出データ ソースの作成日、抽出データ ソース名、更新期間などでフィルターできます。

### このビューに関する注

- 管理ビューにデータが表示されない場合、サイトに関連付けられている Bridge クライアントがあることを確認します。または、ビューの右上隅にある "抽出が作成されました" フィルターの値を変更してください。
- 期待する期間ベースのデータがビューに表示されない場合は、\[すべての値を表示\] (![赤い X マークの付いたフィルター アイコン。](/tableau/current/ja-jp/online/ja-jp/Img/adminview_show_all_values.png)) アイコンをクリックして、\[更新の平均継続時間 (秒)\] フィルターをクリアします。
- "一般的な抽出更新エラー" 表で各バーにカーソルを合わせ、エラーとエラー詳細を表示します。複数のデータ ソースがエラーに関連付けられている場合は、代わりにアスタリスク (\*) が表示されます。
- 場合によっては、_\[抽出のブリッジ タスク\]_ ビューのデータが欠落しているか不完全である場合があります。これは、キャンセルされたジョブや失敗したジョブなどの特定のジョブがビューに含まれていないためです。_\[抽出のバックグラウンド タスク\]_ を使用して、抽出固有のタスクを表示します。