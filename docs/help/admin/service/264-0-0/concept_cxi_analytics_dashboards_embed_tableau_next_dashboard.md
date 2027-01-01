---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41670c3592673a0e1ff2875cfb376bb4796214754da9af6793641d04b4c4b182
title: Embed Customer Signals Intelligence for Tableau Next Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/concept_cxi_analytics_dashboards_embed_tableau_next_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.concept_cxi_analytics_dashboards_embed_tableau_next_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4780c7dbac134f0965fd64d17d8d8d18b57ba170e8ee3f9423e00e154e3aac67
description: Customer Signals Intelligence Tableua Next Analytics includes dashboards you can embed and access in Lightning Experience pages.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Embed Customer Signals Intelligence for Tableau Next Analytics Dashboards

Customer Signals Intelligence Tableua Next Analytics includes dashboards you can embed and access in Lightning Experience pages.

  
| Dashboard | Page to Embed | Add Filter |
| --- | --- | --- |
| Customer Sentiment Insights | Contact Pages | To ensure the dashboard displays relevant data on Contact pages, configure the filter to pass the current Contact's unique ID. Set the **Semantic Model** to **Customer Signals Intelligence Analytics**, the **Field** to **Account Contact ID**, and the **Record Value Field** to **Contact ID**. |
| Customer Sentiment Insights | Account Pages | To ensure the dashboard displays relevant data on Account pages, configure the filter to pass the current Account's unique ID. Set the **Semantic Model** to **Customer Signals Intelligence Analytics**, the **Field** to **Participant Account ID**, and the **Record Value** to **Account ID**. |
| Customer Sentiment Insights | Lead Pages | To ensure the dashboard displays relevant data on Lead pages, configure the filter to pass the current Lead's unique ID. Set the **Semantic Model** to **Customer Signals Intelligence Analytics**, the **Field** to **Lead ID**, and the **Record Value** to **Lead ID**. |

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&language=en_US&type=5).