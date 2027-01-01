---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ce00a1bdadd02abf90465cb7f945711bc15010802ad5aff5a422b857d8c9b9c
title: Embed Likelihood of Renew Policy Dashboard in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_embed_policy_renewal_prediction_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_embed_policy_renewal_prediction_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c10c691e7a12126e16d7a05624ddb23c9b8f4c38b8e35710eeb080850436cdb
description: The Policy Renewal Prediction app includes the Likelihood of Renew Policy dashboard that you can embed and access in Lightning Experience pages.
products:
  - Financial Services
release: "264"
---
# Embed Likelihood of Renew Policy Dashboard in Lightning Pages

The Policy Renewal Prediction app includes the Likelihood of Renew Policy dashboard that you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> for Insurance is enabled and Vlocity Insurance is installed</td></tr></tbody></table>

Give users quick access to the Likelihood of Renew Policy dashboard by embedding it on Lightning pages in your org.

Embed the Dashboard  
| Dashboard | String |
| --- | --- |
| Likelihood of Renew Policy | {“datasets”:{“ED\_Vlc\_LikelihoodToRenewPolicy”:\[{“fields”:\[“NameInsuredId”\],“filter”:{“operator”:“in”,“values”:\[“$Id”\]},“locked”:null,“hidden”:null}\]}} |

For detailed instructions for embedding dashboards, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US) in Salesforce Help.