---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 661f95850019302b03f4c173311f2b894400a5e5fa646a5d6aaecd1e36ed699c
title: "Flow Designer のエラーメッセージ:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/troubleshooting-reference.md
canonical_url: https://docs.mulesoft.com/jp/design-center/troubleshooting-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2e2508a056fb9fe4df3941202eb3c0e81a0b2802f06c6d593d52baccf60f30f
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Flow Designer のエラーメッセージ:page-support-status: eolScheduled

エラーメッセージは Flow Designer の 2 箇所に表示されます。

- 画面の右下隅の赤いボックスにエラーメッセージが表示されます。
    
    この場所にエラーメッセージが表示され、エラーを解決できない場合は、Flow Designer のサポートケースを開いて、サポートケースにメッセージのコンテンツを貼り付けてください。
- 画面の右上隅の ​**\[Run (実行)\]**​ ボタンと ​**\[Deploy (デプロイ)\]**​ ボタンの間にもエラーメッセージが表示されます。
    
    この場所に表示されるすべてのエラーメッセージと、それぞれのエラーを解決するために実行するアクションを下表に示します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 36.3636%;">
<col style="width: 27.2727%;">
<col style="width: 36.3637%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">メッセージ</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">実行するアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Can’t Connect to Mule (Mule に接続できません)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer が Runtime Manager エージェントに接続できません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージが記録されています。Runtime Manager のサポートケースを開いて、サポートケースにエラーメッセージのコンテンツを貼り付けてください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Can’t Retrieve App (アプリケーションを取得できません) (CloudHub)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>現在の組織でアプリケーションを取得する権限がないか、またはアプリケーションが削除されています。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager でアプリケーションが動作しているかどうかを確認してください。動作していない場合は、Flow Designer のサポートケースを開いてください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Can’t Retrieve App (アプリケーションを取得できません) (Project Manager)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer がプロジェクトの情報を取得できませんでした。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer のサポートケースを開いてください。サポートケースでプロジェクトの名前を指定します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Cloudhub Internal Error (CloudHub の内部エラー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub が要求を処理できませんでした。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub のサポートケースを開いてください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Deployment Failed (デプロイに失敗しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロジェクトを CloudHub ワーカーにデプロイできませんでした。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージまたは問題の解決方法 (あるいはその両方) が記録されています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Can’t Be Empty (フローは空にはできません)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule アプリケーションのフローのうち、少なくとも 1 つにトリガーがありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トリガーがないフロー (1 つまたは複数) を見つけて、それぞれにトリガーを追加してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Agent Internal Error (Mule エージェントの内部エラー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer が Mule Runtime で Mule アプリケーションのデプロイまたは停止に失敗しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージまたは問題の解決方法 (あるいはその両方) が記録されています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Enough Permissions (十分な権限がありません)。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象環境の CloudHub でアプリケーションを作成するのに必要な権限がありません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザー ID に ​<em>Design Center 開発者</em>​と ​<em>CloudHub 管理者</em>​のロールが割り当てられている必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Enough Workers (ワーカーが不足しています)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>対象環境のワーカーが不足しています。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Platform 組織の管理者に連絡して、Mule アプリケーションのデザインに必要なリソースの再割り当てや追加を依頼してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Not Ready to Run (実行準備ができていません)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>フローが実行可能な状態まで完成していないか、またはフローにエラーがあります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのフローにトリガーがあり、各トリガーの後に最低 1 つのカードがあることを確認してください。また、カードにエラーインジケーターが表示されていないことを確認してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Operation Failed (操作が失敗しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule Runtime が (起動または停止中に) 要求の処理に失敗しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージまたは問題の解決方法 (あるいはその両方) が記録されています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Packaging Failed (パッケージ処理に失敗しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer が Mule アプリケーションパッケージの構築に失敗しました。Flow Designer は、アプリケーションの実行プロセスの一環としてパッケージを構築します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージまたは問題の解決方法 (あるいはその両方) が記録されています。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Service unavailable (サービスを利用できません)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer が状況を取得したときに​<strong>「503 Service Unavailable」 (503 サービスを利用できません)</strong>​ が返されました。計画的なメンテナンスであれば、503 エラーは短時間で解消します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="http://status.mulesoft.com">status.mulesoft.com</a>​ で計画的なメンテナンスが実施中であるかどうかを確認してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Undeployed (デプロイされていません)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションが CloudHub で動作していません。アプリケーションが CloudHub にワークスペースを持っていない、CloudHub ワーカーがクラッシュした、誰かが Runtime Manager でアプリケーションを停止した、などの理由が考えられます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを再デプロイするには ​<strong>[Run (実行)]</strong>​ をクリックします。(注意: <strong>[Deploy (デプロイ)]</strong>​ ボタンをクリックすると、アプリケーションが別の環境で実行されます。​<strong>[Run (実行)]</strong>​ ボタンにより、アプリケーションがデザイン環境にデプロイされ、そこで実行します。)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Unknown (不明)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer が状況を取得したときに不明なワーカー状態が返されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Flow Designer のサポートケースを開いてください。サポートケースには、プロジェクト名と CloudHub でのアプリケーション名の両方を記入してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Workspace Creation Failed (ワークスペースの作成に失敗しました)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ワーカーの作成中に不明なエラーが発生しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>画面の左下隅にある ​<strong>[Log (ログ)]</strong>​ をクリックして、プロジェクトのログを確認してください。エラーの原因を示すエラーメッセージまたは問題の解決方法 (あるいはその両方) が記録されています。Runtime Manager でもログを確認できます。</p>
</div></div></td>
</tr>
</tbody>
</table>

いずれの場合でも、エラーを解決できないときは Flow Designer のサポートケースを開いてください。サポートケースには、画面に表示されたメッセージのテキストと、プロジェクトのログに記録されているエラーメッセージのテキストを含めてください。

## [](#関連情報)関連情報

- [Mule アプリケーションのデプロイ (Flow Designer)](https://docs.mulesoft.com/jp/design-center/promote-app-prod-env-design-center)