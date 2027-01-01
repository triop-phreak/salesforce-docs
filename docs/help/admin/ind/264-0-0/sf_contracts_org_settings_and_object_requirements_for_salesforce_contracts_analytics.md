---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0fcb61bb9e46a4f26ccaf1a7ab49b731fc0b7ab40cd153b032b4d6bf45979d9
title: Org Settings and Object Requirements for Salesforce Contracts Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_org_settings_and_object_requirements_for_salesforce_contracts_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_org_settings_and_object_requirements_for_salesforce_contracts_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 693659d4964c44400c5e224aea4c362f2cf064d95cf42eab35f34870b2cda140
description: Salesforce Contracts Analytics requires specific org settings and objects so that dashboards are populated correctly.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Org Settings and Object Requirements for Salesforce Contracts Analytics

Salesforce Contracts Analytics requires specific org settings and objects so that dashboards are populated correctly.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note The Analytics Apps and Template functionality included as a part of CRM Analytics is available in English only.

Salesforce org requirements for using Salesforce Contracts Analytics.

- Salesforce Contracts Analytics uses recipes to power dashboards. Recipes require that your org is configured for data sync or direct data.
- Your org needs at least one record of each of these objects:
    
    - Account
    - Quote
    - Product
    - Contracts
    - Sales Contract Lines
    - Contract Document Version
    - Document Template
- After you install Salesforce Contracts Analytics, complete the [post-installation steps](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_analytics_post-installation_steps.htm&release=264.0.0&type=5 "To see your data in the dashboards after you install Salesforce Contracts Analytics, you must schedule your app to refresh.") of scheduling a data sync and scheduling the recipes.