---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7600dda89c6da0dd114928987100119e154cbe9b2f04893f72b663cd031f8a78
title: Understand the Sample Visit Recommendation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_concept_visit_recco_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_visit_recco_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeba3be85a4ac965cfb5e992f9329d47a38e0f9f46c53ccf721ae4fce59ced4f
description: This sample visit recommendation flow shows how to get recommendations that cater to your business needs.
products:
  - Consumer Goods
release: "264"
---
# Understand the Sample Visit Recommendation Flow

This sample visit recommendation flow shows how to get recommendations that cater to your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To see the sample flow, in Flow Builder, go to Visit Recommendation - Sample Flow. Activate the flow before using it. To activate the flow, open the sample flow, click **Save As**, then click **Activate**.

Visits are recommended if these criteria are met:

- Promotions
    - If a promotion is scheduled after {n} days
    - Start date of the promotion >= today + {n}
- Cases
    - If a case was opened in the last {x} weeks, and if a visit wasn’t made since the last case was opened
    - Last visited date - Last case open date <= 0
- Store compliance
    - If a given store was identified as out of stock in the last {x} out {y} visits
    - The store wasn’t visited in the last {n} days

#### See Also

- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&type=5&language=en_US)