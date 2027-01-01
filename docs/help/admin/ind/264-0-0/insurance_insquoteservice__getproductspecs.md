---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 707a03f9a68b178dcd20f04576d9b8e8398c52e95b71138fdef197360ecd9ec8
title: InsQuoteService:getProductSpecs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__getproductspecs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getproductspecs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3079faad5ec047388feb82daeea508517f5a63a30517e8bc38cedb0479b617e6
description: Use this service in an OmniScript to get a list of specific product specs used in a quote, at the Quote Line Item level, and which includes product information.
products:
  - Insurance
release: "264"
---
# InsQuoteService:getProductSpecs

Use this service in an OmniScript to get a list of specific product specs used in a quote, at the Quote Line Item level, and which includes product information.

This is helpful in large group quoting when you want to retrieve the unique products in a quote with multiple root products and multiple instances of the same root product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `getProductSpecs`

## How It Works

1. The service takes a `quoteId` and finds the quote.
2. Returns a JSON that includes these values:
    
    - `productId`
    - `productName`
    - `ProductCode`
    - `Type`
    - `Subtype`

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179636e148">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179636e154">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d179636e148 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179636e154 ">
              <p style="margin-bottom:0;">Id of target quote.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns a list of unique product specs and product information in the output JSON (example below).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

These fields can be changed in the output JSON by modifying the `GetProductSpec` fieldSet on the Product2 object. Note that these fields will always be returned, even if they are removed from the fieldSet.

```
{
    "totalSize": 2,
    "records": [
        {
            "displaySequence": -1,
            "productId": "01tf4000003GucXAAS",
            "productName": "Large Group PMI Advance",
            "ProductCode": "LGPA",
            "Type": "Medical",
            "SubType": "PPO"
        },
        {
            "displaySequence": -1,
            "productId": "01tf4000003GucDAAS",
            "productName": "Customizable Benefit Plan - PPO2",
            "ProductCode": "ANTM CPD PPO2",
            "Type": "Medical",
            "SubType": "PPO"
        }
    ]
}
```