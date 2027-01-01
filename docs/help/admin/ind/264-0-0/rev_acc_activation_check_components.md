---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52d92dd79444dee7ede38330039881c87f1547020f6dfb4c9697a201b28880a7
title: Order Activation Gate Check Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_activation_check_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_activation_check_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da1d308d84ba711b75a8a62a5ff0e1793ce6d0b8e4681cd51552d12c724d3372
description: Review the flow, enable formulas, and error messages installed with the Order Activation Gate Checks bundle.
products:
  - Revenue Cloud
release: "264"
---
# Order Activation Gate Check Components

Review the flow, enable formulas, and error messages installed with the Order Activation Gate Checks bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Installed Flow

The bundle installs one flow that ships as inactive. After you turn on the checks that you want, activate it.

  
| Component | Name | Purpose |
| --- | --- | --- |
| Flow | Validate Order Before Activation | Runs before the order is saved and when the order is created as Activated or its status changes to Activated |

## Activation Checks

Each check has an enable formula that is set to false by default. Set the formula to true to turn that check on. These formulas are part of the Validate Order Before Activation flow.

  
| Check | Formula | Blocks Activation When |
| --- | --- | --- |
| Billing Address | EnableBillingAddressCheckFormula | Any billing street, city, state or province, postal code, or country is blank. |
| Active Contract | EnableContractCheckFormula | The order has no contract, or the contract belongs to a different account, isn't activated, or has expired. |
| Within Contract Term | EnableWithinTermCheckFormula | The order has a contract and the order start date falls before the contract start date or after the contract end date. |
| Bill To Contact | EnableBillToCheckFormula | The order has no bill to contact, or the bill to contact has no email address. |

## Error Messages

When any turned-on check fails, the flow shows this header and then the message for each failed check.

"This order can't be activated yet. Resolve these issues and try again:

- A complete billing address is required before activation. Enter the street, city, state or province, postal code, and country.
- Link this order to an active, unexpired contract that belongs to the order's account.
- Set an order start date that falls within the contract's start and end dates.
- Add a bill to contact with an email address before activation."