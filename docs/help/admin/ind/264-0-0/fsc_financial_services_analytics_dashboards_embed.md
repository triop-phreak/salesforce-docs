---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280a81d27b19c5e785be588a12e9ae1f6513f5983f0b5111500dcb03905c7402
title: Embed Insurance Claims and Policy Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_dashboards_embed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_dashboards_embed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e443e5462968ba22d67d04f4b97989fcb0c5550ee6ffea84bb8afde66e70e731
description: The Analytics for Insurance Claims and Policy Analytics app includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - Financial Services
release: "264"
---
# Embed Insurance Claims and Policy Analytics Dashboards

The Analytics for Insurance Claims and Policy Analytics app includes dashboards that you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> for Insurance is enabled and Vlocity Insurance is installed.</td></tr></tbody></table>

 
| Dashboard | String |
| --- | --- |
| Distributor Sales Performance | {"datasets":{"VLCINS\_InsurancePolicy16":\[{"fields":\["Producer.AccountId"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |
| Distributor Book of Business | {"datasets":{"VLCINS\_InsurancePolicy16":\[{"fields":\["Producer.AccountId"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |

For detailed instructions for embedding dashboards, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US) in Salesforce Help.