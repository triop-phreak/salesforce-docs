---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3fcd51d0c681c5a51c19fe2b3eadf3ed93568e2722cfc60c1c18ef8069eb8d92
title: 機能の欠落エラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-missing-feature-error.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-missing-feature-error
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9fb54d09fc8954bbe0b016da99e55dad9597466634854bf5a3eccc39e9d64fd3
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# 機能の欠落エラー

Anypoint API コミュニティマネージャーをインストールするときに ​`Missing feature`​ エラーが発生する場合は、API コミュニティマネージャー Salesforce 組織でデジタルエクスペリエンス (旧称​_コミュニティ_​) が有効になっていることを確認します。

このエラーは次のようになります。

1\. Lightning Community Themes(communityThemeDefinitions/acm\_template.communityThemeDefinition) Missing feature
Installing this package requires the following feature and its associated permissions: Lightning Community Themes
2. Lightning Community Templates(communityTemplateDefinitions/NTO.communityTemplateDefinition) Missing feature
Installing this package requires the following feature and its associated permissions: Lightning Community Templates
3. Navigation Link Sets(navigationMenus/acm\_template\_Nav0.navigationMenu) Missing feature
Installing this package requires the following feature and its associated permissions: Navigation Link Sets

このエラーを修正するには、 [「デジタルエクスペリエンスの有効化」](https://help.salesforce.com/s/articleView?id=sf.networks_enable.htm&type=5)​のインストールの前提条件の手順に従ってください。