---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d790fcd919e02a11328e9866beaeb1d90758ef3afced2fdfbe713b9143183e6
title: Embed Analytics for Loyalty Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2478db422ec2ecc27e80bce5971c2da576a2820877d5b7edebc888160a027666
description: The Analytics for Loyalty app includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - Loyalty Management
release: "264"
---
# Embed Analytics for Loyalty Dashboards in Lightning Pages

The Analytics for Loyalty app includes dashboards that you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the Member Preferences dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

```
{"datasets":{"LoyaltyLedger":[{"fields":["LoyaltyProgramMemberId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the Member Summary dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

```
{"datasets":{"TransactionJournal":[{"fields":["MemberId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the Member NPS dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

```
{"datasets":{"LoyaltyMemberTier":[{"fields":["LoyaltyMemberId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the Member CSAT dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

```
{"datasets":{"LoyaltyMemberTier":[{"fields":["LoyaltyMemberId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the left pane of the Promotion Performance dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

`{"datasets":{"TransactionJournal":[{"fields":["Promotion.PromotionId"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

To embed the right pane of the Promotion Performance dashboard on a Loyalty Program Member page, use the following string in the Filter String box:

`{"datasets":{"Promotion":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`