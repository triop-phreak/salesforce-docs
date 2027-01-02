---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 18450b6fb33df15e12f8dfd4b9a5864e0a9f61af48fc28a81781c194f6c11d43
title: トークナイゼーション権限の付与
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/grant-tokenization-permissions.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/grant-tokenization-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a2b624c7306055463ccaf638789cf0b14c16f5e83105a6c029a2247c6ec570c6
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# トークナイゼーション権限の付与

組織の管理者は、アクセス管理を使用してユーザーに管理権限を付与できます。

## [](#トークナイゼーション権限)トークナイゼーション権限

ユーザーがトークナイゼーション形式とサービスを作成および管理するには、定義済みの一連の権限が必要です。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">名前</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage Tokenization Formats (トークナイゼーション形式の管理)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の環境のトークナイゼーションサービスで使用するトークナイゼーション形式を作成、変更、および削除できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Manage Tokenization Services (トークナイゼーションサービスの管理)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の環境でトークナイゼーションサービスを作成およびデプロイしたり、トークナイゼーションサービスを変更および削除したりできます。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#ユーザーにトークナイゼーション権限を付与する)ユーザーにトークナイゼーション権限を付与する

1. \[Access Management (アクセス管理)\] ページで、左ナビゲーションメニューに移動して ​**\[Users (ユーザー)\]**​ をクリックします。
2. ユーザーに権限を付与するには、ユーザーの名前をクリックします。
3. **\[Permissions (権限)\]**​ タブで、​**\[Tokenization (トークナイゼーション)\]**​ をクリックします。
4. **\[Permissions (権限)\]**​ メニューから ​**\[Manage Tokenization Formats (トークナイゼーション形式の管理)\]**​ を選択して、青色の「プラス」アイコンをクリックします。
5. \[Environment (環境)\] メニューから環境を選択し、\[Permissions (権限)\] メニューから ​**\[Manage Tokenization Services (トークナイゼーションサービスの管理)\]**​ を選択して、青色の「プラス」アイコンをクリックします。