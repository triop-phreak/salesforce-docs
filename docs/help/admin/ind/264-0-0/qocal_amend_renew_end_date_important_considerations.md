---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30c94a6ee82cc3e6309c39a96f520334a6dcfbe280abb4f24185c5a3af4f7295
title: Changing Subscription End Dates of Termed Assets Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_renew_end_date_important_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_renew_end_date_important_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc063b8672d65d5222cdf69b582c40ecee00fe083f2032f22e539f0f620c87e8
description: Understand the requirements and limitations for modifying subscription end dates during amendments and renewals. Familiarizing yourself with these rules helps you accurately lengthen or shorten a subscription's term to meet evolving customer needs.
products:
  - Revenue Cloud
release: "264"
---
# Changing Subscription End Dates of Termed Assets Considerations

Understand the requirements and limitations for modifying subscription end dates during amendments and renewals. Familiarizing yourself with these rules helps you accurately lengthen or shorten a subscription's term to meet evolving customer needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Term Modification Constraints

Review these critical rules before adjusting a subscription end date.

- Product Restrictions: You can’t change the end date on subscriptions containing ramp deals or usage-based products.
- Transaction Sequence: A term change amendment serves as the final transaction in the chain before an asset expires.
- Isolation Requirements: You can’t perform the amendment within other amendments, renewals, or cancellations.
- Date Limits: The system prohibits setting an end date that occurs before the start date of the current amendment, renewal, or cancellation quote or order.
- Asset Impact: If a quote line item (QLI) or order line item (OLI) has a positive quantity, the term change applies to all end quantity assets.
- Action Categorization: Increasing the subscription term counts as an upsell, while decreasing the term counts as a downsell for the asset action category.