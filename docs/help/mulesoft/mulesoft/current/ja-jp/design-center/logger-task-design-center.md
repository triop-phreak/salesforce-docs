---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 157d695c5b7defb8df607c73e2dfa73ab59cd1b2227d89edf1d90a3a5d7fae31
title: "Logger を使用した実行時のフロー情報のログ記録 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/logger-task-design-center.md
canonical_url: https://docs.mulesoft.com/jp/design-center/logger-task-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68efda7c6afc74bf321931053b27c0b81085c558b12c8717b53e1b1e944465ad
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Logger を使用した実行時のフロー情報のログ記録 (Flow Designer):page-support-status: eolScheduled

1 つ以上の Logger コアコンポーネントをフローに追加して、実行時のフローからの情報をログに記録します。情報のログは、トラブルシューティングや、フローの特定ポイントでの出力の確認に役立ちます。式を使用してログメッセージを作成することもできます。次の表にいくつかの例を示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">式</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>payload</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ペイロードのコンテンツ全体。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>payload.user.id</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ペイロードの「user」の子要素である「id」の値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>attributes.myAttribute</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">「myAttribute」という名前の属性の値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myVariable</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">「myVariable」という名前の変数の値</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>"要求を送信するユーザーの ID" ++ payload.user.id</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">固定テキストに「id」の値を連結。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>upper(payload.user.name)</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ペイロードの「user」の子要素である「name」の値を大文字に変換した文字列。</p></td>
</tr>
</tbody>
</table>

ログを表示するには、Flow Designer の一番下にある領域を展開します。

![log view](/mulesoft/current/ja-jp/design-center/_images/log-view.png)

1. Logger コアコンポーネントをフローに追加します。
2. 式を使用するには、\[Message (メッセージ)\] で \[Function (関数)\] ![logger task design center 0a147](/mulesoft/current/ja-jp/design-center/_images/logger-task-design-center-0a147.png) をクリックします。
    
    固定テキストのみをログに記録する場合は、\[Function (関数)\] はクリックしないでください。テキストのみを入力します。
3. 式を入力します。次に例を示します。
    
    **payload**
4. デフォルトのログレベルである DEBUG を受け入れるか、他の設定を選択してログに記録する情報を減らします。たとえば、INFO を選択します。
5. \[Run (実行)\] をクリックします。
6. モック要求を送信してフローを実行します。
7. 画面の一番下にある ​**\[Logs (ログ)\]**​ タブを展開します。
    
    ![to debug a flow designer project 30b5a](/mulesoft/current/ja-jp/design-center/_images/to-debug-a-flow-designer-project-30b5a.png)
    
    \[Info (情報)\] の後に Mule メッセージペイロードのコンテンツが表示され、プロジェクトで Logger コンポーネントが生成した .logs とアプリケーションの実行やデプロイに関連するメッセージが表示されます。