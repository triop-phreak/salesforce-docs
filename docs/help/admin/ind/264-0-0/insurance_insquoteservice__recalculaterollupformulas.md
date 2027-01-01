---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee47ee36ba073b8f2a56742131b24d7b4339576ded83ee4b10e7d8774e0732ed
title: InsQuoteService:recalculateRollupFormulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__recalculaterollupformulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__recalculaterollupformulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b5e39258f1548c35522fe1830eb46878fcd48494ea141cb2c4d7de047f02707
description: Use this service to sum the price at the child or grandchild quote line item level and recalculates it to the parent quote line item level.
products:
  - Insurance
release: "264"
---
# InsQuoteService:recalculateRollupFormulas

Use this service to sum the price at the child or grandchild quote line item level and recalculates it to the parent quote line item level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `recalculateRollupFormulas`

## How It Works

This service is mainly used for large, multi-instance quotes.

1. When `[InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")` is not completed in one call, the quote is updated with a subset of quote line items through multiple calls; hence, the roll-up in each call is not a complete price.
2. This service takes as an input or remote option the `quoteId` of the quote that needs to recalculate the roll-up price.
3. After all quote line items are added to the quote, this service re-calculates the roll-up price at the parent and root quote line item level.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61252e113">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61252e119">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d61252e113 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d61252e119 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the quote that the service will use to
                recalculate the rollup price.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

Here's a simple example of an updated quote line item Id and its unit price: 

```
{
   "0QL1U0000006GZ4WAM": 1283
}
```