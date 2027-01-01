---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241a1535d4a5ddc9b2ae988d40fca67eff0ad5079e795e3f4a33042e42ae45a4
title: InsQuoteService:priceRootItem
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__pricerootitem.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__pricerootitem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5f0e65f0f38dc340cf06c90954345d648034761a812679922e820a69a3eb567
description: Use this service to calculate the price (and optionally, taxes and fees) for a target root item and its children under a Quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:priceRootItem

Use this service to calculate the price (and optionally, taxes and fees) for a target root item and its children under a Quote.

Class: InsQuoteService

Method: priceRootItem

## How It Works

1. This service takes in a Quote ID as well as the QuoteLineItem ID of the root QuoteLineItem to price.
2. The service will then look at the Product associated with the target QuoteLineItem and run the Calculation Procedure/Integration Procedure for that Product in order to calculate the Price.
    
    - If also calculating taxes and fees, all taxes and fees assigned to the associated Product are also executed.
3. The calculated Price is then persisted onto the target QuoteLineItem and returned in the output.
    
    - If also calculating taxes and fees, the taxes and fees are also persisted on the target QuoteLineItem and returned in the output.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272071e98">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d272071e104">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e98 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e104 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the Quote to price.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e98 ">
              <p style="margin-bottom:0;">
                <code>rootLineId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e104 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the <code>QuoteLineItem</code> to price.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e98 ">
              <p style="margin-bottom:0;">
                <code>calculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e104 ">
              <p>Optional.</p>
              <p>Set to <code>true</code> for the service to calculate taxes and fees.</p>
              <p style="margin-bottom:0;">Default value is <code>true</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e98 ">
              <code>withTaxFeeRounding</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d272071e104 ">
              <p>Optional.</p>
              <p>If true, the calculated tax and fee amounts are rounded to two decimal places by using the half even rounding method. <code>withTaxFeeRounding</code> is effective only when the <code>calculateTaxesAndFees</code> option is also true.
                If false, rounding is disabled.</p>
              <p style="margin-bottom:0;">Default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```json
{
  "quoteId": "0Q05w000001mgQNCAY",
  "rootLineId": "0QL5w000003kyBnGAI"
}
```

## Output JSON

```json
{
  "calculatedTaxesAndFees": {
    "0QL5w0000044u0UGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0SGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0RGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0QGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0PGAQ": {
      "feeAmount": 25,
      "taxAmount": 157.5
    },
    "0QL5w0000044u0KGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0IGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0HGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0GGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0FGAQ": {
      "feeAmount": 25,
      "taxAmount": 157.5
    },
    "0QL5w0000044u0BGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0AGAQ": {
      "feeAmount": 50,
      "taxAmount": 315
    }
  },
  "calculatedPrice": {
    "0QL5w0000044u0SGAQ": 500,
    "0QL5w0000044u0RGAQ": 575,
    "0QL5w0000044u0QGAQ": 0,
    "0QL5w0000044u0IGAQ": 500,
    "0QL5w0000044u0HGAQ": 575,
    "0QL5w0000044u0GGAQ": 0,
    "0QL5w0000044u0FGAQ": 1575,
    "0QL5w0000044u0KGAQ": 0,
    "0QL5w0000044u0PGAQ": 1575,
    "0QL5w0000044u0UGAQ": 0,
    "0QL5w0000044u0BGAQ": 0,
    "0QL5w0000044u0AGAQ": 3150
  }
}
```