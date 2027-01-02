---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95d22f8c819d7760710399725a75fe1dc86bcf11677a8298ce23bed8cc34bf35
title: 信頼済みドメインの許可リスト登録
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/allowlisting-trusted-domains.md
canonical_url: https://docs.mulesoft.com/jp/access-management/allowlisting-trusted-domains
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c35053f3b9af0382a71b7371c9dd47c17d840ef4a78bfc789e3295404cbb409
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# 信頼済みドメインの許可リスト登録

外部リソースに対して行うすべての HTTP 要求は、API Console プロキシを通過します。セキュリティ上の理由から、ドメインを信頼済みドメインとして Anypoint Platform に登録する必要があります。

新しいドメインを追加する手順は、次のとおりです。

1. 組織のシステム管理者権限を持つアカウントを使用して Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. **\[Trusted domains (信頼済みドメイン)\]**​ をクリックします。
4. **\[Add domain (ドメインを追加)\]**​ をクリックします。  
    ドメインは、既存の信頼済みドメインと一致しない必要があり、MuleSoft または Anypoint Platform のドメインまたはサブドメインでない必要があります。
5. 表示されるダイアログボックスで、ドメイン名を入力し、​**\[Add domain (ドメインを追加)\]**​ をクリックします。  
    _結果_​: ドメインが信頼済みドメインのリストに追加されました。信頼済みドメインページにリダイレクトされ、ドメインを編集または削除できます。親組織にドメインを登録した場合、すべてのビジネスグループでも許可リストに登録されます。

## [](#ドメインの自動登録)ドメインの自動登録

API 仕様を Exchange にパブリッシュするか、プロキシ経由で要求を送信すると、実装のベース URI が信頼済みドメインのリストに自動的に追加されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Exchange の公開ポータルから、またはモッキングサービスの共有可能なリンクからの認証されていない要求は、自動的に登録されます。</td></tr></tbody></table>