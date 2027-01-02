---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbe19c38689cb2504c0ac1d84ca0f44b1618d1b1e0b35b03d9a2f88d2a315c94
title: Anypoint DataGraph のコントラクトの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/datagraph-managing-contracts.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/datagraph-managing-contracts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d7c0a3c66c701c920679efc50cc07fbd9b4cfac195bf13dbb82bdb06a89d0cca
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# Anypoint DataGraph のコントラクトの管理

Anypoint DataGraph 管理者は、指定されたユーザーログイン情報と SLA 層に基づいてアクセス権を付与するこで、認証されたクライアントアプリケーションのみが統合スキーマを使用できるようにします。

クライアントアプリケーションは、Anypoint DataGraph を介して統合スキーマへのアクセスを要求します。アクセスを承認すると、クライアントアプリケーションとその環境の統合スキーマ間にコントラクトが作成され、クライアントアプリケーションが登録されます。詳細は、​[「クライアントアプリケーションとコントラクト」](https://docs.mulesoft.com/jp/api-manager/latest/api-contracts-landing-page)​を参照してください。

## [](#anypoint-datagraph-コントラクト管理)Anypoint DataGraph コントラクト管理

API Manager で、DataGraph の ​**\[Contracts (コントラクト)\]**​ ページには、アクセスを要求したクライアントアプリケーション、承認したクライアントアプリケーション、およびコントラクトを失効させたクライアントアプリケーションがリストされます。

![DataGraph の \[Contracts (コントラクト)\] ページ](_images/datagraph-contracts.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td>クライアントアプリケーションに関する追加情報を取得するには、アプリケーション名の横にある ​<strong>[&gt;]</strong>​ アイコンをクリックします。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td>アプリケーションのアクセスを失効させるには、​<strong>[Revoke (失効)]</strong>​ をクリックします。
<div class="paragraph">
<p>アクセスを復元するには、​<strong>[Restore (復元)]</strong>​ をクリックします。</p>
</div></td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [Anypoint DataGraph の概要](https://docs.mulesoft.com/jp/datagraph/)
- [Anypoint DataGraph の権限](https://docs.mulesoft.com/jp/datagraph/permissions)