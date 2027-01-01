---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e93d8af99954a29a8e40b970ebc9545701c22b73ef9de4f4419ed717697ddbfe
title: Considerations for Recording Gifts in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_considerations_for_recording_gifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_considerations_for_recording_gifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acea5a1e6ca8cac7355c92a505766b5160a473c38b82e2723b3c0a77bffb7fed
description: Before you start recording gifts, review these considerations for each gift process.
products:
  - Education Cloud
release: "264"
---
# Considerations for Recording Gifts in Education

Before you start recording gifts, review these considerations for each gift process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107139e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d107139e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d107139e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Gift Entry

- You can map custom fields for gift entry. See [Map Custom Fields to Use During Gift Entry](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_map_custom_fields_to_use_during_gift_entry.htm&release=264.0.0&type=5 "Track and report on gift data by adding custom fields to the Gift Entry page. Capture additional information about gifts, such as a donor’s preferred communication method and the purpose of the gift.").
- Deleting a gift entry doesn’t automatically delete the related gift transaction. Delete the gift transaction separately.
- The system sets the transaction status for each gift entry to Pending by default, except for cash payments. Gift entries that are cash or check payments automatically set the transaction status to Paid.
- Customize the Gift Entry Grid with multiple templates to build targeted and efficient experiences that help users to capture the right gift data quickly and accurately. See [Create and Manage Gift Entry Grid Templates](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_and_manage_geg_templates.htm&release=264.0.0&type=5 "Customize the Gift Entry Grid with multiple templates to build targeted and efficient experiences that help users to capture the right gift data quickly and accurately.").

## Gift Transactions

You can change a gift transaction status, but some restrictions apply depending on the status. For example, you can only update a paid gift transaction to Unpaid, Failed, or Fully Refunded. For a complete list of allowed status updates, see [Gift Transactions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_transactions.htm&release=264.0.0&type=5 "Use gift transactions to track donations that you receive as one-time gifts or as an installment to fulfill a commitment.").

## Gift Commitments

When you use gift entry to indicate that a gift transaction paid against an existing gift commitment with a gift commitment schedule, you can only record one payment for each gift transaction. When using the gift entry grid to enter gifts for a batch, you can record separate gift entry rows for separate gift transactions for the same commitment. However, you can't apply one gift entry row to multiple transactions.

- A gift transaction autonames to the commitment amount, even if the entry amount is different.
- When the gift entry has processed the gift transaction, any edits require multiple steps and manipulation of the gift transaction status.
- You can't remove a gift commitment from a gift entry after it’s applied.

For a gift commitment to appear in a gift entry:

- Include a date in the Effective Start Date field.
- Set the status of the gift commitment to Active.
- The donor must match on the gift transaction and gift commitment.
- The gift transaction must be linked to both a gift commitment and a gift commitment schedule.
- Make sure that the Gift Received Date is within the Installment Extension Day Count window for the Transaction Due Date for the next scheduled Gift Transaction.

## Gift Batches

The processes to remove entries from and setting default values for a gift batch depends on how you process the gift batch.

If you use the gift entry grid to process batches:

- Delete rows from the Gift Entries related list on a gift batch.
- To set default values for a batch, use the "Set Batch Defaults" quick action on a Gift Batch record.

If you use the Process Gift Batch flow to process batches:

- To remove an entry from a batch, edit from the entry page. If you use delete from the batch screen, it deletes the entry entirely.
- To automatically fill all fields for each gift exactly as set, including donor information, select **Set as Default**. The default remains even if you exit and then return to the batch.