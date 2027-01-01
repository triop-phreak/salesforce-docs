---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65d805900123303c1c34562d540c06e095bf7eab66edf8f3c328ce69bbdd6dac
title: InsQuoteService:getPlanSpecs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__getplanspecs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getplanspecs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 175d8f912b9b251891e3b80709b8523745358bb53c21023ede2751bf39fae5b4
description: Use this service to get all the quote line items (that is to say, the plan specs) associated with a specific product.
products:
  - Insurance
release: "264"
---
# InsQuoteService:getPlanSpecs

Use this service to get all the quote line items (that is to say, the plan specs) associated with a specific product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `getPlanSpecs`

## How It Works

1. Takes the `quoteId` and `productId`.
2. Returns quote line item id, instance key of the quote line item, and product info for any plan using the specified product.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119566e96">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119566e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e96 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e102 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of target quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e96 ">
              <p style="margin-bottom:0;">
                <code>productSpecId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e102 ">
              <p>Id of target Product.</p>
              <p style="margin-bottom:0;">Ignored if
                <code>coverageSpecIds</code> option is provided.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e96 ">
              <p style="margin-bottom:0;">
                <code>coverageSpecIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119566e102 ">
              <p>List of Coverage Ids.</p>
              <p style="margin-bottom:0;">Ignored if
                <code>productSecId</code> option is provided.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns a list in the output JSON of either QuoteLineItem specs for the product Ids which match the target product Id, or of QuoteLineItem specs which contain a child with a productId that matches any of the provided Coverage Ids (example below).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The fields returned in the output JSON can be updated by modifying the `GetQuoteLineItemSpec` fieldSet on the QuoteLineItem object. Note that the Id, instanceKey, and productId fields will always be returned, even if they are removed from the fieldSet.

```
{
  'records': [{
    'Id': '0QLf4000000SX3tGAG',
    'instanceKey': 'Coverage 1a',
    'productId': '01tf4000001ZcLnAAK'
  }, {
    'Id': '0QLf4000000SX3rGAG',
    'instanceKey': 'Coverage 1b',
    'productId': '01tf4000001ZcLnAAK'
  }]
}
```