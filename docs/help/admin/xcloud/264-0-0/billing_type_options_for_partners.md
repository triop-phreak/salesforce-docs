---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7376c92b90e84ce2d60a6350bd5bb4fcfa1f237e3c35a3b3ec6b76d540e406e4
title: Billing Type Options for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/billing_type_options_for_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.billing_type_options_for_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc2e88b1f97a0bd79529d271628b28550cf6159bb5391e6a41b1a821b8c1ec4b
description: While creating a Loyalty Program Partner record, you can specify the billing type—Prepaid or Postpaid—for your partner.
products:
  - Loyalty Management
release: "264"
---
# Billing Type Options for Partners

While creating a Loyalty Program Partner record, you can specify the billing type—Prepaid or Postpaid—for your partner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

To view the billing type of a partner, go to a loyalty program partner record's Partner Details section.

## Prepaid Billing for Partners

Partners who choose prepaid billing are required to purchase point packs from the loyalty program. Partners use the purchased points to offer their products or services to members for accruing points. Whenever a member accrues points for a partner transaction, points are debited from the partner’s prepaid packs. When members redeem the points, points are credited to the partner's account. Points can be credited or debited to partners for accruals, redemption cancellations, or custom processes.

Partner Balances for Prepaid Billing  
| Name | Description |
| --- | --- |
| Purchased Points | The number of points purchased by the partner from the loyalty program. |
| Points Balance | Shows the points balance of the partner. The balance is determined by deducting the debited points from the purchased points. |
| Credited Points | Number of points credited to partners for member redemptions, accrual cancellations, or custom processes. Credited points determine the amount that loyalty program is liable to pay the partner. |
| Debited Points | Number of points debited from partners for member accruals, redemption cancellations, or custom processes. Debited points determine the partner's liability towards the loyalty program. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The Last Processed Date Time field indicates the date and time when the partner's points balance was last calculated. You can set the alert value for prepaid billing the minimum point balance to send alerts to partners for low points pack balance.

## Postpaid Billing for Partners

Partners who choose postpaid billing are required to pay the bill amount after offering their products or services to members. The amount can be credited or debited to partners for accruals, redemption cancellations, or custom processes. Whenever a member accrues points for partner transactions, the amount is added to the partner’s liability. Similarly, when members redeem points, the amount is credited to the partner’s bill amount. The sum of all credits and debits of the partner is calculated from the inception to the last processed date. This value is shown in the Postpaid Bill Amount field in the Postpaid Billing Details section of a partner record. A positive value indicates that the partner is liable to the program. A negative value indicates that the program is liable to the partner.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The Last Processed Date Time field indicates the date and time when the partner's outstanding bill amount was last calculated. You can set the alert value for postpaid billing the maximum outstanding bill to send alerts to partners.

#### See Also

- [_Salesforce Help_: Manage Partner Points for Prepaid Billing (Example)](https://help.salesforce.com/s/articleView?id=xcloud.manage_partner_points_for_prepaid_billing.htm&release=264.0.0&type=5 "This example shows how loyalty program managers create a loyalty program partner with prepaid billing and how admins set up a process to manage partner points.")