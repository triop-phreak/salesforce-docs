---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78916f4b827f5b88384138393c2566355b7ddb29fc698123e568b4095a6d1908
title: Anypoint DataGraph の権限の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/permissions.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41b9916f2694acc2b2de627c2c072b9821b76ad26ffd15c4a886d6ab4f34f552
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# Anypoint DataGraph の権限の使用

Anypoint DataGraph ではアクセス管理権限が提供されるため、組織のセキュリティ要件を満たし、同時にチーム間のコラボレーションを促進できます。

Anypoint DataGraph の権限は、他の Anypoint Platform 製品の権限とは無関係です。

統合スキーマに参加するには、API を追加するビジネスグループに対する​**「Exchange Viewers (Exchange 閲覧者)」**​権限が必要です。詳細は、​[「ユーザーアクセス権限の設定」](https://docs.mulesoft.com/jp/exchange/to-set-permissions)​を参照してください。

次の権限は、環境ごとにビジネスグループ単位で使用できます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Admin (管理)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>権限の対象:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>統合スキーマへの参加、コンシューム、操作</p>
</li>
<li>
<p>使用量メトリクスの表示</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Contribute (参加)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>権限の対象:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>統合スキーマへのソース API の追加</p>
</li>
<li>
<p>統合スキーマに追加されたソース API スキーマの編集</p>
</li>
<li>
<p>クエリを実行するためのアクセス権の要求</p>
</li>
<li>
<p>環境への API スキーマの昇格</p>
</li>
<li>
<p>UI からクエリを実行中にクエリトレースをリアルタイムで表示する</p>
</li>
<li>
<p>クエリエディターから統合スキーマのコピーをダウンロードする</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Consume (コンシューム)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>権限の対象:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>統合スキーマを表示および探索する</p>
</li>
<li>
<p>クエリを実行し、UI からデータ要求を行うためのアクセス権を要求する</p>
</li>
<li>
<p>クエリエディターから統合スキーマのコピーをダウンロードする</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Operate (操作)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>権限の対象:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>顧客向けのログを表示する</p>
</li>
<li>
<p>Anypoint Datagraph の専用ロードバランサーの URL を設定する</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連リソース)関連リソース

- Anypoint DataGraph SLA 層の設定とコントラクトの管理についての詳細は、API Manager ドキュメントの​[「Anypoint DataGraph 管理」](https://docs.mulesoft.com/jp/api-manager/latest/datagraph-landing-page)​を参照してください。
- Anypoint DataGraph のユーザー権限とロールを設定する手順については、​[「ユーザーへの権限とロールの付与」](https://docs.mulesoft.com/jp/access-management/users#granting-permissions-and-roles-to-users)​を参照してください。