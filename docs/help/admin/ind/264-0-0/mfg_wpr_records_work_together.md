---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfcf32469985b1055921dff370534eca5540a7b4c7eb59dc98d531d8cc62f996
title: How Warranty Parts Return Records Work Together in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_records_work_together.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_records_work_together.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87a2917a8384835b5620ae1144072a32b937a3582ef3a98143b02f02616738fa
description: Review how product, asset, warranty, claim, and location records support the Warranty Parts Return service process.
products:
  - Manufacturing
release: "264"
---
# How Warranty Parts Return Records Work Together in Manufacturing Cloud

Review how product, asset, warranty, claim, and location records support the Warranty Parts Return service process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Warranty Parts Return uses records from Warranty Lifecycle Management, inventory, and account records. Create these records in the order shown so that the service process can identify eligible parts and create return orders.

## Records That Work Together

  
| Record | Description | Creation Order |
| --- | --- | --- |
| Product | Represents products and replacement parts that can be returned. | 1 |
| Contact | Identifies customer or partner contacts who participate in the return. | 2 |
| Asset | Represents the product or part instance covered by the claim. | 3 |
| Claim Item | Identifies the claimed asset on the warranty claim. The intake OmniScript lists claim items whose Asset ID matches the selected asset. The process doesn't validate warranty coverage before listing those items. | 4 |
| Claim Coverage Payment Detail | Captures the part replacement line items that can be returned. The intake OmniScript lists only payment details where Is Part Return Required is true and the related claim coverage points to the selected claim item. | 5 |
| Location | Represents inventory and shipping sites used for the return. Location provides the values that appear in Destination Location on the return order. | 6 |
| Associated Location | Forms the basis for the values shown in Source Location on the return order, drawn from the locations associated with the account. | 6 |
| Claim Participant | Identifies the participants and their roles on the claim, which the process uses to associate the correct contact with the return request. | 7 |

## Return Order Records

The Process Warranty Parts Return fulfillment flow creates a Return Order and Return Order Line Items from the selected claim coverage payment details. It sets Status and Status Category to Draft and Process Type to ServicePartReturn, and then copies Contact, Account, Case, Source Location, and Destination Location from the request. The flow doesn't set Processing Plan or Repayment Method. It then updates the selected claim coverage payment details with the new Return Order and Return Order Line Item, sets the case Status to Closed, and emails the case contact if the contact has an email address.