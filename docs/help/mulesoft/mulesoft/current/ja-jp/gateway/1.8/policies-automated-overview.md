---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c1a1706ebd0326d5b902591378fb64ac0d96444f99e506732c1353c3fa385302
title: 自動ポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/policies-automated-overview.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/policies-automated-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b25585c092dfd3ac7c90d264958aaced3bc5c80063ef7884c1997a765447aa5f
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# 自動ポリシー

自動ポリシーを使用して、Flex Gateway で実行されるすべての API に同じポリシーを適用することで、セキュリティ要件とロギング要件を強化します。ポリシーの自動化により、安全で一貫した API をすばやく設計、構築してデプロイできます。

自動ポリシーを使用すると、対象環境で重要なポリシーが自動的に適用され、エラーが減少するため、確信を持って API をデプロイできます。システム管理者は、ポリシーを忘れずに手動で挿入して共通の標準を適用する必要がなくなります。

すべての​[内部ポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-included-directory)​と​[カスタムポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-custom-overview)​を自動ポリシーとして設定でき、それらを、環境下で実行されている API に適用できます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>自動ポリシーで保護されている API インスタンスには​<a href="https://docs.mulesoft.com/jp/gateway/1.8/flex-use-api-alerts" class="xref page">アラート</a>​を追加できません。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [自動ポリシーの適用](https://docs.mulesoft.com/jp/gateway/1.8/policies-automated-applying)