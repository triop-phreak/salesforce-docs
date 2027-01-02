---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c11de2231a0b121db20eb7c250b4d7dae559253d8b33ae19f01c241136a5f2df
title: API Governance の CLI コマンド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-governance/cli-command-list.md
canonical_url: https://docs.mulesoft.com/jp/api-governance/cli-command-list
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2b6cc4a5b7d27d222184a6c5631b9171c20169c5215e539b295eb7d0318c8086
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
# API Governance の CLI コマンド

Anypoint CLI コマンドを使用して、API Governance プロセスを自動化し、カスタムルールセットを操作できます。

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
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-validate-and-publish#publish-ruleset" class="xref page">exchange:asset:upload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムルールセットアセットをそのドキュメントと共に Exchange にアップロードする (アセットをパブリッシュする)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/monitor-api-conformance#governance-api-evaluate" class="xref page">governance:api:evaluate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検索条件を評価して、その条件を満たす API に適用されるルールセットを決定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-new#governance-api-inspect" class="xref page">governance:api:inspect</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API 仕様を調べ、そのスキーマをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/find-conformance-issues#governance-api-validate" class="xref page">governance:api:validate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたガバナンスルールセットに対して API 仕様を検証する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-validate-and-publish#governance-document" class="xref page">governance:document</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスルールセット定義のドキュメントファイルを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-profiles#governance-profile-create" class="xref page">governance:profile:create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスプロファイルを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-profiles#governance-profile-delete" class="xref page">governance:profile:delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスプロファイルを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-profiles#governance-profile-info" class="xref page">governance:profile:info</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のガバナンスプロファイル ID の情報をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-profiles#governance-profile-list" class="xref page">governance:profile:list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのガバナンスプロファイルをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-profiles#governance-profile-update" class="xref page">governance:profile:update</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスプロファイルを更新する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-modify#governance-ruleset-clone" class="xref page">governance:ruleset:clone</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスルールセットをコピーし、指定された更新をルールに適用する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-modify#governance-ruleset-info" class="xref page">governance:ruleset:info</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ルールセットルールをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/create-custom-rulesets#governance-ruleset-init" class="xref page">governance:ruleset:init</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>データスキーマに基づいてガバナンスルールセット定義を初期化する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/api-governance/custom-rulesets-validate-and-publish#governance-ruleset-validate" class="xref page">governance:ruleset:validate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ガバナンスルールセット仕様の形式を検証する</p>
</div></div></td>
</tr>
</tbody>
</table>

# [](#install-anypoint-cli)Anypoint Platform CLI をインストールする

API Governance CLI コマンドを使用する予定がある場合は、コマンドを実行する場所に Anypoint Platform CLI をインストールします。Anypoint CLI のインストールには、API Governance プラグインが含まれています。前提条件となるソフトウェア要件を含むインストール手順についての詳細は、[Anypoint CLI 4.x のインストール](https://docs.mulesoft.com/jp/anypoint-cli/latest/install)を参照してください。

## [](#permissions-anypoint-cli)Anypoint CLI ガバナンスコマンドの権限

Anypoint Platform の機能にアクセスする Anypoint CLI コマンドを正常に実行するには、適切な権限が必要です。

`governance`​ コマンドには次の権限が必要です。

- なし:
    
    Anypoint Platform にアクセスせずにローカルで実行されるコマンド (​`ruleset validate`​、​`ruleset document`​、​`api validate`​ など)
- Governance Administrator (ガバナンス管理者):
    
    API Governance エンティティを更新するコマンド (​`profile create`​、​`profile update`​、​`profile delete`​ など)
- Governance Viewer (ガバナンス閲覧者):
    
    API Governance 情報のみをリストするコマンド (​`api inspect`​、​`profile list`​ など)

## [](#ruleset-dev-cli)ルールセット開発 CLI

カスタムルールセットの作成には、オープンソース CLI、​`ruleset-development-cli`​ を使用することもできます。​[「ルールセット開発 CLI を使用してルールセットを作成する」](https://docs.mulesoft.com/jp/api-governance/custom-rulesets-new#create-rulesets-using-cli)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint API Governance 入門](https://docs.mulesoft.com/jp/api-governance/get-started)