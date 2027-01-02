---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 13b388899143d75b1bfbdb69dec84f0bbd2d49744c453287129ff7f1668d4118
title: Anypoint CLI 3.x コマンドリスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/3.x/anypoint-platform-cli-commands.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/3.x/anypoint-platform-cli-commands
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e091022ddec1545fe43e9959bdeee61876299c4da2ddcf9e713e513bac2143c4
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 3.x
latest: false
---
# Anypoint CLI 3.x コマンドリスト

Anypoint Platform CLI で Anypoint Platform の次の機能を管理できます。

- [Anypoint Platform アカウント](#account)
- [環境とビジネスグループ](#env-business-groups)
- [API Governance](#api-governance)
- [API Manager](#api-mgr)
- [Cloudhub 2.0](#cloudhub2-apps)
- [CloudHub アプリケーション](#cloudhub-apps)
- [CloudHub 専用ロードバランサー](#cloudhub-dlb)
- [CloudHub Anypoint VPC](#cloudhub-vpc)
- [DataGraph ロードバランサー](#datagraph-load-balancers)
- [DataGraph API ソース管理](#datagraph-source)
- [Design Center プロジェクト](#design-center)
- [Exchange アセット](#exchange-assets)
- [ハイブリッドアプリケーション](#standalone-apps)
- [ハイブリッドアプリケーションのアラート](#standalone-alerts)
- [ローカルサーバー](#servers)
- [ローカルサーバーグループ](#server-groups)
- [ローカルクラスターサーバー](#server-clusters)
- [\[rtf-apps\]](#rtf-apps)
- [Runtime Fabric インスタンス](#rtf-instances)

## [](#account)Anypoint Platform アカウント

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-user-describe" class="xref page">account user describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アカウントの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-business-group-list" class="xref page">account business-group list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-business-group-describe" class="xref page">account business-group describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビジネスグループの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-environment-list" class="xref page">account environment list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-environment-create" class="xref page">account environment create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい環境を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-environment-delete" class="xref page">account environment delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/account#account-environment-describe" class="xref page">account environment describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境の詳細を表示する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#env-business-groups)環境とビジネスグループ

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/env-business-groups#use-environment" class="xref page">use environment</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定された環境をアクティブにする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/env-business-groups#use-business-group" class="xref page">use business-group</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたビジネスグループをアクティブにする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#api-governance)API Governance

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">コマンド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">説明</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-api-evaluate" class="xref page">governance api evaluate</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">検索条件を評価して、その条件を満たす API に適用されるルールセットを決定する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-api-inspect" class="xref page">governance api inspect</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API 定義を調べ、そのスキーマをリストする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-api-validate" class="xref page">governance api validate</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたガバナンスルールセットに対して API 定義を検証する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-document" class="xref page">governance document</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスルールセット定義のドキュメントファイルを作成する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-profile-create" class="xref page">governance profile create</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスプロファイルを作成する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-profile-delete" class="xref page">governance profile delete</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスプロファイルを削除する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-profile-info" class="xref page">governance profile info</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">特定のガバナンスプロファイル ID の情報をリストする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-profile-list" class="xref page">governance profile list</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織内のすべてのガバナンスプロファイルをリストする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-profile-update" class="xref page">governance profile update</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスプロファイルを更新する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-ruleset-clone" class="xref page">governance ruleset clone</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスルールセットをコピーし、指定された更新をルールに適用する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-ruleset-info" class="xref page">governance ruleset info</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルールセットルールをリストする</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-ruleset-init" class="xref page">governance ruleset init</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データスキーマに基づいてガバナンスルールセット定義を初期化する</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-governance#governance-ruleset-validate" class="xref page">governance ruleset validate</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ガバナンスルールセット定義の形式を検証する</p></td>
</tr>
</tbody>
</table>

## [](#api-mgr)API Manager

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-alert-add" class="xref page">api-mgr alert add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスアラートを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-alert-list" class="xref page">api-mgr alert list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスのアラートをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-change-specification" class="xref page">api-mgr api change-specification</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange の新しいバージョンを選択して、API インスタンスのアセットバージョンを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-classify" class="xref page">api-mgr api classify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の環境の API インスタンスを分類する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-delete" class="xref page">api-mgr api delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-deploy" class="xref page">api-mgr api deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub、ハイブリッドサーバー、Runtime Fabric に API をデプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-deprecate" class="xref page">api-mgr api deprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスを非推奨にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-describe" class="xref page">api-mgr api describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API の詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-download-proxy" class="xref page">api-mgr api download-proxy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルディレクトリに API プロキシ ZIP ファイルをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-edit" class="xref page">api-mgr api edit</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスを編集する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-list" class="xref page">api-mgr api list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager 2.x のすべての API をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-manage" class="xref page">api-mgr api manage</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットを使用して、新しい API、API バージョン、新しい API インスタンスを管理する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-promote" class="xref page">api-mgr api promote</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>昇格元環境の API インスタンスを昇格する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-redeploy" class="xref page">api-mgr api redeploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub、ハイブリッドサーバー、Runtime Fabric に API を再デプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-api-undeprecate" class="xref page">api-mgr api undeprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの非推奨を解除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-contract-delete" class="xref page">api-mgr contract delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API コントラクトを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-contract-list" class="xref page">api-mgr contract list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスに対するすべてのコントラクトをリストする。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-apply" class="xref page">api-mgr policy apply</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスにポリシーを適用する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-describe" class="xref page">api-mgr policy describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のポリシーテンプレートの情報と使用可能な設定プロパティを表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-disable" class="xref page">api-mgr policy disable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシーを無効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-edit" class="xref page">api-mgr policy edit</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシー設定を編集する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-enable" class="xref page">api-mgr policy enable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスのポリシーを有効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-list" class="xref page">api-mgr policy list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポリシーをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-policy-remove" class="xref page">api-mgr policy remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の API インスタンスからポリシーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-tier-add" class="xref page">api-mgr tier add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SLA 層を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-tier-copy" class="xref page">api-mgr tier copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピー元からコピー先 API インスタンスに SLA 層をコピーする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-tier-delete" class="xref page">api-mgr tier delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスから SLA 層を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/api-mgr#api-mgr-tier-list" class="xref page">api-mgr tier list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API インスタンスの SLA 層をリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub2-apps)Cloudhub 2.0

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-delete" class="xref page">runtime-mgr application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-deploy" class="xref page">runtime-mgr application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アプリケーションを使用して指定された対象にアプリケーションをデプロイし、指定されたランタイムバージョンを実行する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-describe" class="xref page">runtime-mgr application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-describe-json" class="xref page">runtime-mgr application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の JSON 応答でアプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-download-logs" class="xref page">runtime-mgr application download-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを指定されたディレクトリにダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-list" class="xref page">runtime-mgr application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-modify" class="xref page">runtime-mgr application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ済みのアプリケーションを修正する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-start" class="xref page">runtime-mgr application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>停止中のアプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-stop" class="xref page">runtime-mgr application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの実行を停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub2-apps#runtime-mgr-application-tail-logs" class="xref page">runtime-mgr application tail-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを追跡する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-apps)CloudHub アプリケーション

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-alert-list" class="xref page">runtime-mgr cloudhub-alert list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのアラートをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-alert-history-describe" class="xref page">runtime-mgr cloudhub-alert-history describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラームの履歴の情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-list" class="xref page">runtime-mgr cloudhub-application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-describe" class="xref page">runtime-mgr cloudhub-application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-describe-json" class="xref page">runtime-mgr cloudhub-application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工のアプリケーション JSON 応答を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-stop" class="xref page">runtime-mgr cloudhub-application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中のアプリケーションを停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-start" class="xref page">runtime-mgr cloudhub-application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-restart" class="xref page">runtime-mgr cloudhub-application restart</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行中のアプリケーションを再起動する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-delete" class="xref page">runtime-mgr cloudhub-application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#deploy-to-cloudhub" class="xref page">runtime-mgr cloudhub-application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいアプリケーションをデプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-modify" class="xref page">runtime-mgr cloudhub-application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存のアプリケーションを変更する (必要に応じて ZIP ファイルを更新する)</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-download-logs" class="xref page">runtime-mgr cloudhub-application download-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたディレクトリにアプリケーションをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-tail-logs" class="xref page">runtime-mgr cloudhub-application tail-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションログの末尾を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-apps#runtime-mgr-cloudhub-application-copy" class="xref page">runtime-mgr cloudhub-application copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub アプリケーションをコピーする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-dlb)CloudHub 専用ロードバランサー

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-list" class="xref page">cloudhub load-balancer list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのロードバランサーをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-describe" class="xref page">cloudhub load-balancer describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-describe-json" class="xref page">cloudhub load-balancer describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の JSON 応答でロードバランサーの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-create" class="xref page">cloudhub load-balancer create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-start" class="xref page">cloudhub load-balancer start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-stop" class="xref page">cloudhub load-balancer stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-delete" class="xref page">cloudhub load-balancer delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-ssl-endpoint-add" class="xref page">cloudhub load-balancer ssl-endpoint add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>証明書を既存のロードバランサーに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-ssl-endpoint-remove" class="xref page">cloudhub load-balancer ssl-endpoint remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーから証明書を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-ssl-endpoint-set-default" class="xref page">cloudhub load-balancer ssl-endpoint set-default</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーが提供するデフォルトの証明書を設定する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-ssl-endpoint-describe" class="xref page">cloudhub load-balancer ssl-endpoint describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定の証明書のロードバランサー設定を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-whitelist-add" class="xref page">cloudhub load-balancer whitelist add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-whitelist-remove" class="xref page">cloudhub load-balancer whitelist remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>IP または IP の範囲をロードバランサーの許可リストから削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-mappings-describe" class="xref page">cloudhub load-balancer mappings describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーのプロキシマッピングルールをリストする。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-mappings-add" class="xref page">cloudhub load-balancer mappings add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>指定されたインデックスでプロキシマッピングルールを追加する。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-mappings-remove" class="xref page">cloudhub load-balancer mappings remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシマッピングルールを削除します。​<code>certificateName</code>​ が指定されていない場合、デフォルトの SSL エンドポイントのマッピングが表示されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-dynamic-ips-enable" class="xref page">cloudhub load-balancer dynamic-ips enable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的 IP を有効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-load-balancer-dynamic-ips-disable" class="xref page">cloudhub load-balancer dynamic-ips disable</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>動的 IP を無効にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-region-list" class="xref page">cloudhub region list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サポートされているすべてのリージョンをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-dlb#cloudhub-runtime-list" class="xref page">cloudhub runtime list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用可能なすべてのランタイムをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#cloudhub-vpc)CloudHub Anypoint VPC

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-list" class="xref page">cloudhub vpc list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての Anypoint VPC をリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-describe" class="xref page">cloudhub vpc describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC の詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-describe-json" class="xref page">cloudhub vpc describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の Anypoint VPC JSON 応答を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-create" class="xref page">cloudhub vpc create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint VPC を作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-delete" class="xref page">cloudhub vpc delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存の Anypoint VPC を削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-environments-add" class="xref page">cloudhub vpc environments add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager 環境と Anypoint VPC の関連付けを変更する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-environments-remove" class="xref page">cloudhub vpc environments remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager 環境と Anypoint VPC の関連付けを変更する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-business-groups-add" class="xref page">cloudhub vpc business-groups add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC を一連のビジネスグループと共有する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-business-groups-remove" class="xref page">cloudhub vpc business-groups remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint VPC を一連のビジネスグループと共有する。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-dns-servers-set" class="xref page">cloudhub vpc dns-servers set</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部 DNS サーバーを使用して解決されるドメイン名を設定する。オプションを指定せずに使用する場合、内部 DNS が無効になります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-dns-servers-unset" class="xref page">cloudhub vpc dns-servers unset</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部 DNS サーバーを使用して解決されるドメイン名のリストをクリアする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-firewall-rules-describe" class="xref page">cloudhub vpc firewall-rules describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-firewall-rules-add" class="xref page">cloudhub vpc firewall-rules add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/cloudhub-vpc#cloudhub-vpc-firewall-rules-remove" class="xref page">cloudhub vpc firewall-rules remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>この Anypoint VPC の Mule アプリケーションのファイアウォールルールを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#datagraph-load-balancers)DataGraph ロードバランサー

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph#datagraph-load-balancer-config-add" class="xref page">datagraph load-balancer-config add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph に追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph#datagraph-load-balancer-config-describe" class="xref page">datagraph load-balancer-config describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint DataGraph の専用ロードバランサー設定を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph#datagraph-load-balancer-config-remove" class="xref page">datagraph load-balancer-config remove</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>専用ロードバランサー設定を Anypoint DataGraph から削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#datagraph-source)DataGraph API ソース管理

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-add" class="xref page">datagraph sources add</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ソースを追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-promote" class="xref page">datagraph sources promote</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ソースを昇格する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-update" class="xref page">datagraph sources update</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ソースを更新する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-scale" class="xref page">datagraph scale</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>統合スキーマに対する API コールをスケーリングする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-schema-download" class="xref page">datagraph schema-download</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>統合スキーマをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-delete" class="xref page">datagraph sources delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ソースを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-get" class="xref page">datagraph sources get</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API ソースを取得する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-sources-list" class="xref page">datagraph sources list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての API ソースをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/datagraph-source#datagraph-describe" class="xref page">datagraph describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>DataGraph に関する情報を返す</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#design-center)Design Center プロジェクト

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-create" class="xref page">designcenter project create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Design Center プロジェクトを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-delete" class="xref page">designcenter project delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Center プロジェクトを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-download" class="xref page">designcenter project download</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Center プロジェクトのコンテンツをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-publish" class="xref page">designcenter project publish</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Center プロジェクトを Exchange にパブリッシュする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-upload" class="xref page">designcenter project upload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロジェクトのコンテンツを Design Center にアップロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/design-center#designcenter-project-list" class="xref page">designcenter project list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべての Design Center プロジェクトをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#exchange-assets)Exchange アセット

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-upload" class="xref page">exchange asset upload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アセットをアップロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-uploadv2" class="xref page">exchange asset uploadv2</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange Experience API v2 を使用して Exchange アセットをアップロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-mutabledataupload" class="xref page">exchange asset mutableDataUpload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存の Exchange アセットの変更可能なデータを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-modify" class="xref page">exchange asset modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アセットを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-download" class="xref page">exchange asset download</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アセットをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-list" class="xref page">exchange asset list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>すべてのアセットをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-download" class="xref page">exchange asset page download</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットの説明ページをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-modify" class="xref page">exchange asset page modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットの説明ページを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-upload" class="xref page">exchange asset page upload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットの説明ページをアップロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-update" class="xref page">exchange asset page update</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットの説明ページを更新する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-delete" class="xref page">exchange asset page delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットの説明ページを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-page-list" class="xref page">exchange asset page list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のアセットのすべてのページをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-copy" class="xref page">exchange asset copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アセットをコピーする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-delete" class="xref page">exchange asset delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange のアセットを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-deprecate" class="xref page">exchange asset deprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットを非推奨にする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-undeprecate" class="xref page">exchange asset undeprecate</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットの非推奨を解除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-describe" class="xref page">exchange asset describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>特定のアセットの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-resource-upload" class="xref page">exchange asset resource upload</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットポータルにリソースをアップロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-resource-list" class="xref page">exchange asset resource list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットポータルでパブリッシュ済みのリソースをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-resource-download" class="xref page">exchange asset resource download</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットポータルからリソースをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/exchange-assets#exchange-asset-resource-delete" class="xref page">exchange asset resource delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットポータルからリソースを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#standalone-apps)ハイブリッドアプリケーション

<table><tbody><tr><td class="icon"><i class="fa icon-caution" title="Caution"></i></td><td class="content">Anypoint Platform CLI で対象サーバーを認識できるように、手動で各サーバーをプラットフォームに登録する必要があります。</td></tr></tbody></table>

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-artifact" class="xref page">runtime-mgr standalone-application artifact</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションアーティファクトバイナリをダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-deploy" class="xref page">runtime-mgr standalone-application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オンプレミスサーバー、サーバーグループ、クラスターにアプリケーションをデプロイまたは再デプロイする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-describe-json" class="xref page">runtime-mgr standalone-application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションの未加工の JSON 応答を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-modify" class="xref page">runtime-mgr standalone-application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションアーティファクトを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-start" class="xref page">runtime-mgr standalone-application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-delete" class="xref page">runtime-mgr standalone-application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-describe" class="xref page">runtime-mgr standalone-application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションの詳細情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-list" class="xref page">runtime-mgr standalone-application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのスタンドアロンアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-restart" class="xref page">runtime-mgr standalone-application restart</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションを再起動する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-stop" class="xref page">runtime-mgr standalone-application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションを停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-apps#runtime-mgr-standalone-application-copy" class="xref page">runtime-mgr standalone-application copy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションをコピーする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#standalone-alerts)ハイブリッドアプリケーションのアラート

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-alerts#runtime-mgr-standalone-alert-describe" class="xref page">runtime-mgr standalone-alert describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラートの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-alerts#runtime-mgr-standalone-alert-create" class="xref page">runtime-mgr standalone-alert create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンランタイムの新しいアラートを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-alerts#runtime-mgr-standalone-alert-modify" class="xref page">runtime-mgr standalone-alert modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンランタイムのアラートを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/standalone-alerts#runtime-mgr-standalone-alert-list" class="xref page">runtime-mgr standalone-alert list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のスタンドアロンランタイムのすべてのアラートをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#servers)ローカルサーバー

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers#runtime-mgr-server-describe" class="xref page">runtime-mgr server describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers#runtime-mgr-server-modify" class="xref page">runtime-mgr server modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers#runtime-mgr-server-token" class="xref page">runtime-mgr server token</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバー登録トークンを取得する。新しいサーバーを登録するには、このトークンを使用する必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers#runtime-mgr-server-delete" class="xref page">runtime-mgr server delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/servers#runtime-mgr-server-list" class="xref page">runtime-mgr server list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スタンドアロンアプリケーションアーティファクトを変更する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#server-groups)ローカルサーバーグループ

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-create" class="xref page">runtime-mgr serverGroup create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーのサーバーグループを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-describe" class="xref page">runtime-mgr serverGroup describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-modify" class="xref page">runtime-mgr serverGroup modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを変更する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-add-server" class="xref page">runtime-mgr serverGroup add server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーをサーバーグループに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-delete" class="xref page">runtime-mgr serverGroup delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-list" class="xref page">runtime-mgr serverGroup list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのサーバーグループをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-groups#runtime-mgr-servergroup-remove-server" class="xref page">runtime-mgr serverGroup remove server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーグループのサーバーを削除する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#server-clusters)ローカルクラスターサーバー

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-add-server" class="xref page">runtime-mgr cluster add server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバーをクラスターに追加する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-delete" class="xref page">runtime-mgr cluster delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスターを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-list" class="xref page">runtime-mgr cluster list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>環境内のすべてのクラスターをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-remove-server" class="xref page">runtime-mgr cluster remove server</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスターからサーバーを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-create" class="xref page">runtime-mgr cluster create</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しいクラスターを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-describe" class="xref page">runtime-mgr cluster describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サーバークラスターの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/server-clusters#runtime-mgr-cluster-modify" class="xref page">runtime-mgr cluster modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クラスターを変更する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#rtf--apps)Runtime Fabric アプリケーション管理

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-delete" class="xref page">runtime-mgr application delete</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-deploy" class="xref page">runtime-mgr application deploy</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange アプリケーションを使用して指定された対象にアプリケーションをデプロイし、指定されたランタイムバージョンを実行する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-describe" class="xref page">runtime-mgr application describe</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-describe-json" class="xref page">runtime-mgr application describe-json</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未加工の JSON 応答でアプリケーションの情報を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-download-logs" class="xref page">runtime-mgr application download-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを指定されたディレクトリにダウンロードする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-list" class="xref page">runtime-mgr application list</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織内のすべてのアプリケーションをリストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-modify" class="xref page">runtime-mgr application modify</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ済みのアプリケーションを修正する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-start" class="xref page">runtime-mgr application start</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>停止中のアプリケーションを開始する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-stop" class="xref page">runtime-mgr application stop</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの実行を停止する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/runtime-fabric-apps#runtime-mgr-application-tail-logs" class="xref page">runtime-mgr application tail-logs</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仕様のアプリケーションのログを追跡する</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#rtf-instances)Runtime Fabric インスタンス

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
<p><a href="https://docs.mulesoft.com/jp/anypoint-cli/3.x/rtf-instances#runtime-mgr-rtf-list" class="xref page">runtime-mgr rtf list</a>​</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>使用可能な Runtime Fabric インスタンスをリストする</p>
</div></div></td>
</tr>
</tbody>
</table>