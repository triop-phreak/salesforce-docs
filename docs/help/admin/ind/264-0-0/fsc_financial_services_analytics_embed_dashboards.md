---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7cd9eb902515b22dec5ccd368a1bf1a07ee1641ded7d898175485221a2aee35
title: Embed Analytics for Wealth Management Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85d9477617cfa8de3e8f95d3828e25adf0fcf43f7bb25993535612637c8855b8
description: Analytics for Wealth Management includes dashboards intended for embedding and access in Lightning Experience pages.
products:
  - Financial Services
release: "264"
---
# Embed Analytics for Wealth Management Dashboards in Lightning Pages

Analytics for Wealth Management includes dashboards intended for embedding and access in Lightning Experience pages.

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US) in Salesforce Help. Here are examples using dashboards from the Analytics for Wealth Management app, including the code for the filter attribute set in Step 4 of [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US).

**Financial Advisor Home.** Intended for access through your Financial Services Cloud home page, but can be embedded anywhere you want to show data insights.

**Financial Account.** Embed in a financial accounts record page. Set the Filter attribute with the following:

```


{'datasets':{'FSC_FinancialAccount':[{'fields':['Id'], 'filter':{'operator': 'in', 'values':['$Id']}}]}}

```

**Goal.** Embed in a financial goals record page. Set the Filter attribute with the following:

```


{'datasets':{'FSC_FinancialGoal':[{'fields':['Id'], 'filter':{'operator': 'in', 'values':['$Id']}}]}}

```

**Lead & Referral.** Embed in a lead or referral record page. Set the Filter attribute with the following:

```


{'datasets':{'FSC_Lead':[{'fields':['Id'], 'filter':{'operator': 'in', 'values':['$Id']}}]}}

```

**Opportunity.** Embed in a product record page. Set the Filter attribute with the following:

```


{'datasets':{'FSC_Opportunity':[{'fields':['Id'], 'filter':{'operator': 'in', 'values':['$Id']}}]}}

```