---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e43fb94bb0e0dae875fdcf39e472da47bc9775c0b339885d35ba81fa815c782a
title: Differences Between Calculation Status Field and Validation Result Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_differences_between_calculation_status_field_and_validation_result_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_differences_between_calculation_status_field_and_validation_result_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d5da919fc64e98bcf04bdf07ccc43a12d7f9e0f1ab5e273c93b3fa34f5dcf1
description: Map the Calculation Status field and Validation Result field to specific tasks within your pricing and orchestration engine to maintain an effective transaction lifecycle and avoid inaccurate business decisions. While both fields track transaction states, each serves a unique purpose based on your business requirements.
products:
  - Revenue Cloud
release: "264"
---
# Differences Between Calculation Status Field and Validation Result Field

Map the Calculation Status field and Validation Result field to specific tasks within your pricing and orchestration engine to maintain an effective transaction lifecycle and avoid inaccurate business decisions. While both fields track transaction states, each serves a unique purpose based on your business requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Use the Calculation Status field exclusively to monitor the real-time progress of execution tasks. For example, use it to see if pricing or tax calculation is in progress for a specific quote. Because these values are often imprecise, avoid using them as a definitive state machine to block business logic such as order activation or billing.

Use the Validation Result field as the primary indicator to determine if a transaction is valid and ready to advance. This field provides granular control over the transaction lifecycle by preventing lifecycle advancement. For example, if a transaction is marked as complete, this field prevents the quote from becoming an order.

This example illustrates some best practices for an effective integration of the pricing and order orchestration for a transaction.

Imagine a user performs a corrective action on pricing fields and configures the transaction process to skip pricing. Follow these validation standards to integrate the pricing and order orchestration effectively.

- **Set validation status:** Explicitly update the Validation Result to `TransactionIncomplete` if a skipped action renders the quote invalid.
- **Automate the process:** Automate the setting of these results through integrated quote and order systems rather than relying on manual user input.
- **Avoid ambiguity:** Don’t rely on null values, because they fail to differentiate between a successful action and no action.

Include all system validations to calculate the final transaction state. Use this table to compare how these fields determine if an order is ready for activation.

  
| Field Name | Recommended Use | Business Logic Impact |
| --- | --- | --- |
| Calculation Status | Progress monitoring only. For example, Pricing in progress. | Don’t use this status to block lifecycle steps, such as billing or assetization. |
| Validation Result | Determining transaction validity. For example, TransactionIncomplete. | Use this field to prevent lifecycle advancement for invalid quotes and orders. |

In summary, use the Calculation Status field to view background task progress and the Validation Result field to determine if a transaction is complete and valid for the next stage.

If an error occurs during transaction processing, the Calculation Status update may not complete, which can leave the transaction in the Saving state. In this state, users can't edit the transaction in the Sales Transaction Line Editor. To retry the transaction, use the Place Sales Transaction (PST) API through Apex, Flow, or Connect REST API endpoints.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We recommend that you don't manually update the Calculation Status field unless no other recovery option is available. Manual updates can introduce inconsistencies and lead to unexpected behavior in downstream processes such as quote-to-order conversion or order assetization.

To manually update the Calculation Status field, create a permission set that includes the Edit Calculation Status on Quote and Order system permission. Before updating the Calculation Status field on the quote or order, assign the permission set to the user.