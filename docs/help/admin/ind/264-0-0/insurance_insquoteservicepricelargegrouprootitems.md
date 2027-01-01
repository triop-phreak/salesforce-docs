---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b340dbaf03cfc55b8a6a5baf4d38ae65b044f4c5c6a314985299e072ee40985a
title: InsQuoteService:priceLargeGroupRootItems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservicepricelargegrouprootitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservicepricelargegrouprootitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc32238ce6ba2cee530c4cfd69cfdacc332ad65856c2d470a41f574fee02d184
description: This service calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:priceLargeGroupRootItems

This service calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.

Class: `InsQuoteService`

Method: `priceLargeGroupRootItems`

## How It Works

1. The service takes a Quote ID as a required input. When the `isRateAll` option is set to `false`, a Quote Line Item ID of the root Quote Line Item to be priced is also required.
2. The service queries the target Quote to make sure there is a Group Census associated with the Quote.
3. The service determines if the product or products are configured for Member Based or Summary Based rating.
    1. If `isRateAll` is set to `true`, the service queries all the root items under the Quote. It looks at the product associated with each Quote Line Item and, based on the `PricingStrategyType__c` option, determines if the Product is configured for Member Based or Summary Based rating. Then the service splits the Quote Line Items into two groups.
    2. If `isRateAll` is set to `false`, the service queries the target root item and determines if the product associated with the Quote Line Item is configured for Member Based Rating or Summary Based Rating.
4. If there are root items configured for Member Based rating, the service calls the `InsuranceRatingPtc.rateCensus` service to calculate a price for all the root items configured for Census Based Rating in a single batch. The `InsuranceRatingPtc.rateCensus` service is an async service so it doesn't update the price for these root items. Instead, it returns an async request ID and batch Job ID.
5. If there are root items configured for Summary Based Rating, the service calls the `InsuranceRatingPtc.rateCensusSummary` service to calculate a price for all the root items configured for Summary Based Rating in a single batch. The `InsuranceRatingPtc.rateCensusSummary` service is a synchronous service, so the service updates the price for these root items synchronously.
6. The service returns the ID list of root items configured for Census Based Rating and the ID list of root items configured for Summary Based Rating. The service returns an optional `asyncRequestId` and `batchJobId` if there are root items configured for Census Based Rating.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416182e123">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416182e126">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e123 ">
              <code>jurisdiction</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e126 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The jurisdiction used to
                qualify census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e123 ">
              <code>quoteId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e126 ">
              <p>Required. </p>
              <p style="margin-bottom:0;">The ID of the
                quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e123 ">
              <code>rootLineId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e126 ">
              <p>Required when the <code>isRateAll</code> option is <code>false</code>. </p>
              <p style="margin-bottom:0;">The ID of
                the root line item.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416182e202">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d416182e205">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e202 ">
              <code>calculateTaxesAndFees</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e205 ">
              <p>Optional.</p>
              <p>Default value is <code>true</code>.</p>
              <p style="margin-bottom:0;">Set to <code>true</code>
                to calculate taxes and fees.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e202 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e205 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The effective date used for rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e202 ">
              <code>isRateAll</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d416182e205 ">
              <p>Required.</p>
              <p>Boolean.</p>
              <p>Default value is <code>false</code>.</p>
              <p style="margin-bottom:0;">Indicates whether to rate all root items in the quote. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
  "quoteId": "0Q05w000001mgQNCAY",
  "rootLineId": "0QL5w000003kyBnGAI"
}
```

## Options JSON

Here's the sample options JSON:

```json
{     
  "isRateAll": false,
  "effectiveDate": "2023-06-22",
  "calculateTaxesAndFees": true 
}
```

## Output JSON

Here's the sample output JSON:

```json
{
  "hasAsyncCall": true,
  "summaryRatingLineIds": {"0QL5w000003kyBnGAI"},
  "asyncRatingLineIds": {"0QL5w0000044u0SGAQ"},
  "asyncRequestId": "8zk9f00000Q5jUEHNS",
  "batchJobId": "0md9f00000Q5jUEHNS",
  "calculatedTaxesAndFees": {
    "0QL5w0000044u0UGAQ": {
      "feeAmount": null,
      "taxAmount": null
    },
    "0QL5w0000044u0SGAQ": {
      "feeAmount": null,
      "taxAmount": null
    }
  }
}
```