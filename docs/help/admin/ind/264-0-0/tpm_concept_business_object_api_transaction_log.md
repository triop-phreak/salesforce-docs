---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36b41b31623869ce9b1a0e4b3547aed2951cfc3f9885bc3522d5d44eb84e0e76
title: Business Object API Transaction Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_business_object_api_transaction_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_business_object_api_transaction_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4e1c6ed92a02db31ff4cc5bed4d81b365d2bf9c88c4bc29661614d8a5b940f7
description: The BO API Transaction Log object tracks the status of each promotion created, copied, or updated through an import, mass copy, mass update, or creation transaction.
products:
  - Consumer Goods
release: "264"
---
# Business Object API Transaction Log

The BO API Transaction Log object tracks the status of each promotion created, copied, or updated through an import, mass copy, mass update, or creation transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Huge effort is required to plan, create, and run promotions. Creating thousands of promotions is a time-consuming task.

Trade Promotion Management provides setup flows and APIs that simplify the creation, copying, and update of promotions. For instance, all promotions created in the previous year can be copied and run for the next year with a single click in the trade calendar.

Here are some examples of simplified promotion import, create, copy, and update:

- Import: Imports multiple promotions from external systems under the same transaction by providing only the minimum information required to create or update the promotions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can import promotions from external systems by using the Promotion Business Objects (BO) APIs. You can import up to 10,000 promotions under the same transaction.
- Mass copy: Copies multiple promotions simultaneously from the trade calendar and promotion list view by using simplified setup flows. For example, if you want to plan promotions for the next planning period, use this feature to copy the promotions of the current planning period. These promotions can be updated later, if necessary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The mass-copy setup flow uses the PromotionBoApi Aura component to process promotions. If you use a customized setup flow, use the PromotionBoApi Aura component.
- Mass update: Updates multiple promotions simultaneously.
- Single promotion creation using a simplified promotion creation wizard: Creates one promotion using the simplified promotion-creation setup flow. This flow takes minimal input to create a runnable promotion.

These processes take minimal inputs from the user and transform the inputs into runnable promotions by applying the necessary workflow steps.

Every import, mass copy, mass update, or single promotion creation that the user initiates is considered a transaction. Each transaction can create or update one or more promotions. The BO API Transaction Log object serves as a tracker for these transactions. The system creates a BO API Transaction Log record for each promotion in a transaction. These records provide information on the status of all promotions in the transaction.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note All promotions created or updated by a transaction have the same Transaction Id. So, promotions can be grouped based on the transaction to which they belong.

| Scenario | transaction status | the generated user notification... |
| --- | --- | --- |
| Transaction is initiated for one promotion | Successful | Redirects you to the promotion details page when you click the notification. |
| Transaction is initiated for one promotion | Unsuccessful | Contains the transaction ID of the process. When you click the notification, you’re redirected to the custom notification page of the transaction. |
| Transaction is initiated for multiple promotions | Successful | Contains the number of promotions that are processed successfully along with the transaction ID of the process. When you click the notification, the system redirects you to the custom notification page of the transaction. |
| Transaction is initiated for multiple promotions | Partially successful | Contains the number of promotions that are processed successfully and that resulted in an error along with the transaction ID of the process. When you click the notification, the system redirects you to the custom notification page of the transaction. |
| Transaction is initiated for multiple promotions | Unsuccessful | Contains the transaction ID of the process. When you click the notification, the system redirects you to the custom notification page of the transaction. |

Custom Notification Page

When you click the user notification that you receive after a promotion transaction process is completed, the system redirects you to the custom notification page of the transaction.

This table lists the attributes of the BO API Transaction Log record for each promotion in the transaction.

| Fields | Description |
| --- | --- |
| Transaction ID | The transaction ID. |
| Record Name | The name of the BO API Transaction Log record. |
| Action | The workflow that's run through the transaction. |
| Status | The status of the process. |
| Promotion | A link to the promotion that's created, updated, or copied. |
| Error Type | The type of error that occurred during the transaction. |
| Error Information | A brief description of the errors that occurred during the transaction. |