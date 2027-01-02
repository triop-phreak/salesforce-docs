---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 430e26ba0302706ed61f734d46d9d3c977493bb544fd1b26d31d9d887dd1ec20
title: MuleSoft Automation パッケージ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer/ms_composer_hyperautomation.md
canonical_url: https://docs.mulesoft.com/jp/composer/ms_composer_hyperautomation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 929ec98007aa6e25cfb385c8eb7f6e9cd88ea50906b2b7f56e612f0e4857b024
description: MuleSoft Documentation Site
products:
  - Composer
latest: true
---
# MuleSoft Automation パッケージ

[MuleSoft Automation パッケージ](https://www.mulesoft.com/automation-pricing-new)​を使用すると、Anypoint Platform にログインして MuleSoft Composer や ​[MuleSoft Robotic Process Automation (RPA)](https://docs.mulesoft.com/rpa-home/)​ にアクセスできます。MuleSoft Automation パッケージにより、アプリケーションの接続や自動化の作成に必要なすべてが MuleSoft Composer に含まれます。

MuleSoft Automation パッケージでは、コンポーザーユーザーは次の Anypoint Platform 機能を使用できます。

- [Anypoint 監査ログ](https://docs.mulesoft.com/jp/access-management/audit-logging)
- [Anypoint Exchange](https://docs.mulesoft.com/jp/exchange/)
- [Anypoint Visualizer](https://docs.mulesoft.com/visualizer/)
- [Anypoint Monitoring](https://docs.mulesoft.com/jp/monitoring/)

## [](#mulesoft-automation-パッケージを使用したコンポーザーへのアクセス)MuleSoft Automation パッケージを使用したコンポーザーへのアクセス

MuleSoft Automation パッケージを使用してコンポーザーにアクセスするには、まずユーザーにアクセス権を付与し、Anypoint Platform にログインしてコンポーザーを開きます。

### [](#システム管理者-コンポーザーユーザーにアクセス権を付与する)システム管理者: コンポーザーユーザーにアクセス権を付与する

Anypoint Platform を介してコンポーザーにアクセスするには、Anypoint 管理者はまず次の作業を行う必要があります。

1. ユーザーの ​[Anypoint Platform アカウント](https://docs.mulesoft.com/jp/access-management/managing-your-account)​を作成します。
2. 次のいずれかの​[ロール](https://docs.mulesoft.com/jp/composer/ms_composer_prerequisites#change-user-roles)​を各ユーザーに付与します。
    
    1. **Composer Base User (コンポーザー基本ユーザー)**​: このユーザーは各自のフローを作成および管理できます。
    2. **Composer Super User (コンポーザースーパーユーザー)**​: このユーザーは各自のフローを作成および管理できます。また、このユーザーは所有権を取得したり、Anypoint Composer 組織のフローを管理したりできます。​[\[Usage Summary (利用状況概要)](https://docs.mulesoft.com/jp/composer/ms_composer_automation_credits)\]​ は、「Composer Super User (コンポーザースーパーユーザー)」ロールを持つユーザーのみが使用できます。

### [](#mulesoft-automation-パッケージを使用してコンポーザーにアクセスする)MuleSoft Automation パッケージを使用してコンポーザーにアクセスする

MuleSoft Automation パッケージを使用してコンポーザーにアクセスする手順は、次のとおりです。

1. [Anypoint Platform](https://docs.mulesoft.com/anypoint-code-builder/start-acb)​ にログインします。
2. **\[Anypoint Platform\]**​ ページで、​**\[Go to Composer (コンポーザーに移動)\]**​ をクリックします。

include:composer::\_partials/see-also.adoc\[\]