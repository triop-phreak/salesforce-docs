---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b43d13f4d73cc516fbece716469e227e8a86ab1aaa6e2499be86244eb0fdc5aa
title: Usage Selling Assets Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_considerations_usage_selling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53b58abb2b891c83fffe1e3809858c1fd270d01857666d9c82a5aed1ff99f4fe
description: Understand the limitations and behaviors of usage-based assets before setting up or selling usage products. Reviewing these requirements ensures accurate grant management, consumption tracking, and account binding throughout the asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Usage Selling Assets Considerations

Understand the limitations and behaviors of usage-based assets before setting up or selling usage products. Reviewing these requirements ensures accurate grant management, consumption tracking, and account binding throughout the asset lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Usage Asset Lifecycle Behaviors

When you manage usage-based assets, the system applies specific rules to rates and resource grants.

- Amended Rates: The rate for an amended asset changes to reflect the new terms.
- Unused Grants: The system forfeits any unused resource grants when you renew or cancel the asset.
- Renewal Grant Quantity: When Pricing Source is **Last Transaction**, the new term receives the original sold grant quantity. The remaining grant balance from the previous term doesn't transfer.
- Grant Proration: The system supports proration for these scenarios.
    - Amendments: The amendment process prorates new grants amended mid-term for the remaining duration.
    - Refreshes: The refresh process prorates new grants.
    - Cancellations: The cancellation process prorates grants for the remaining duration based on the cancellation date.

## Early and Late Renewals

- Amendments, renewals, and cancellations require today's date or a future date as the effective date. Past-date changes are blocked to prevent billing mismatches with recorded usage.
- You can renew expired assets with a start date that can be today, in the future, or in the past after the expiry date. The process fills gaps with zero Asset State Periods.
- Ramped usage-based products don't support amendments, renewals, or cancellations with a backdated or future-dated effective date. Use today's date for these transactions on ramped usage-based products.

## Consumption Object Updates for Same-Day Cancellations

When you create and cancel assets within the same day, associated consumption objects remain active. Update these fields to prevent continuous summary generation and rating failures caused by missing rate card entries.

 
| Consumption Object | Field Updates |
| --- | --- |
| Usage Entitlement Account | Set the end date and time to match the start date and time. |
| Usage Entitlement Bucket | Set the end date and time to match the start date and time. |
| Transaction Usage Entitlement | Set the end date and time to match the start date and time. |
| Liability Summary | Set status to **Invoiced**. |
| Usage Ratable Summary | Set status to **Rated** and rate to zero. |
| Usage Summary | Set status to **Liable Summary Complete**. |

## Grant Binding Requirements

The transaction system prioritizes accounts for grant binding based on the specified hierarchy.

1\. Opportunity Account

If present, the system uses the opportunity account even if an account for quote exists.

2\. Account for Quote

If the opportunity account is missing, the system uses the account specified in the **Account for Quote** field.

3\. Binding Failure

Grant binding fails if both the opportunity account and account for quote are missing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

If you turn off the [Create Quotes Without a Related Opportunity](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US) setting, the Account for Quote field is unavailable. Binding fails in this scenario even if an opportunity is linked to the quote.

#### See Also

- [Usage Management Limits](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_limits.htm&type=5&language=en_US)