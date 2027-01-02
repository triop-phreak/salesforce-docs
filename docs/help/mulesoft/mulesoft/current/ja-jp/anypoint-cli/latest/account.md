---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c4d008f1630a15b28e6a920eff9cb5adf2dc347195c2f8bf6c29126396570e55
title: Anypoint Platform アカウントの CLI
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/account.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/account
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 56f01bd57535bc7dfb49887f2066d87e3bcb427713983fc3b3d2747c1971864e
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
# Anypoint Platform アカウントの CLI

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-user-describe">account:user:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アカウントの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-business-group-list">account:business-group:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-business-group-describe">account:business-group:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-environment-list">account:environment:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-environment-create">account:environment:create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい環境を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-environment-delete">account:environment:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#account-environment-describe">account:environment:describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境の詳細を表示する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#account-user-describe)account:user:describe

\> account:user:describe  \[flags\]

ユーザー名、氏名、メールアドレス、アカウントの作成日などのアカウント情報を返します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。

## [](#account-business-group-list)account:business-group:list

\> account:business-group:list \[flags\]

すべての​[ビジネスグループ](https://docs.mulesoft.com/jp/access-management/business-groups)​を表示します。ビジネスグループの名前、種別 (「Master」または「Business unit」)、ID を返します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。

## [](#account-business-group-describe)account:business-group:describe

\> account:business-group:describe  \[flags\] <identifier>

このコマンドは、​`<identifier>`​ で渡すビジネスグループに関する情報を表示します。  
`<identifier>`​ が指定されていない場合、このコマンドは現在のセッションのビジネスグループの情報を表示します。 識別子は、最初に ID の一致を検索し、次に名前を検索します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ビジネスグループまたは組織名にスペースが含まれている場合、その名前を ​<code>"</code>​ 文字で囲みます。</p>
</div>
<div class="listingblock">
<div class="content">
<pre>&gt; account:business-group:describe "QA Organization"</pre>
</div>
</div>
</td>
</tr>
</tbody></table>

ビジネスグループオーナー、種別、サブスクリプション情報、グループのエンタイトルメント、実行環境を返します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。

## [](#account-environment-list)account:environment:list

\> account:environment:list \[flags\]

このコマンドは、Anypoint Platform のすべての環境をリストします。環境名、ID、および Sandbox 環境かどうかどうかを返します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。

## [](#account-environment-create)account:environment:create

\> account:environment:create \[flags\] <name>

このコマンドは、​`<name>`​ で設定した名前を使用して新しい環境を作成します。  
​`--type`​ フラグを使用して、環境種別を指定します。  
環境種別では、次の値がサポートされています。

- `design`
- `production`
- `sandbox`

種別が指定されていない場合、このコマンドは Sandbox 環境を作成します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。

## [](#account-environment-delete)account:environment:delete

\> account:environment:delete  \[flags\] <name>

このコマンドは、​`<name>`​ で指定される環境を削除します。  

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">このコマンドは、削除する前に 2 回入力を促しません。削除命令を送信する場合、確認を求められることはありません。</td></tr></tbody></table>

このコマンドでは、デフォルトのフラグ ​`--help`​ のみを受け入れます。

## [](#account-environment-describe)account:environment:describe

\> account:environment:describe \[flags\] <name>

このコマンドは、​`<name>`​ で指定される環境に関する情報を返します。  
`<name>`​ が指定されていない場合、このコマンドは現在のセッションの環境に関する情報を返します。

`--output`​ フラグを使用して、応答形式を指定します。サポートされている値は、​`table`​ (デフォルト) および ​`json`​ です。

このコマンドでは、デフォルトのフラグ ​`--help`​ を受け入れます。