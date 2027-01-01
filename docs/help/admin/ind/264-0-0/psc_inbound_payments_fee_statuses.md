---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f44f1be7a17ea0c8cddf5ab0d88a0a459f55413e6188e0b43175c858a83c2f6
title: Regulatory Transaction Fee Statuses and Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_fee_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_fee_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c8ece003bb5bd6bcd0c0f93c046aa4314b38ffd71e05c944919b324e032cb18
description: Review the different status values of a Regulatory Transaction Fee and the valid status transitions.
products:
  - Public Sector
release: "264"
---
# Regulatory Transaction Fee Statuses and Transitions

Review the different status values of a Regulatory Transaction Fee and the valid status transitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Status field on the Regulatory Transaction Fee object is a restricted picklist that allows only the transitions in this topic. Any other change produces a validation error. The Payment object uses a different set of values: Draft, Processed, Canceled, Pending, and Failed.

Status Definitions  
| Status | Definition |
| --- | --- |
| Draft | Created but not yet invoiced. |
| Due | Invoiced and ready for payment. |
| Partially Paid | Paid in part, with a balance remaining. |
| Paid | Paid in full, with a settled invoice. |
| Refunded | Fully refunded through a negative adjustment. |
| Partially Refunded | Partly refunded through a negative adjustment. |
| Refund Failed | A refund attempt that ended in an error. |
| Canceled | Canceled and closed to further transitions. |

Valid Status Transitions   
| From Status | To Status | Trigger |
| --- | --- | --- |
| Draft | Due | Invoicing Status changes to Invoiced and Posted. |
| Draft | Canceled | A manual change or an automation cancels the fee. |
| Due | Paid | The subscriber reconciles a full payment. |
| Due | Partially Paid | The subscriber reconciles a partial payment. |
| Due | Canceled | A manual change or an automation cancels the fee. |
| Partially Paid | Paid | The subscriber reconciles the remaining balance. |
| Partially Paid | Partially Refunded | Your workflow calls the Recompute API with a negative amount. |
| Partially Paid | Canceled | A manual change or an automation cancels the fee. |
| Paid | Refunded | Your workflow calls the Recompute API with a full negative amount. |
| Paid | Partially Refunded | Your workflow calls the Recompute API with a partial negative amount. |
| Partially Refunded | Refund Failed | A refund attempt fails at the gateway. |
| Refund Failed | Refunded | A retried refund succeeds. |
| Refund Failed | Partially Refunded | A retried refund succeeds. |

Canceled and Refunded are terminal statuses with no further transitions.

## Common Invalid Transitions

- A paid fee can't revert to Draft or Due.
- An invoiced fee can't revert to Draft.
- A canceled fee can't return to Due.
- A fully refunded fee can't return to Paid.
- A draft fee can't move to Paid before invoicing.