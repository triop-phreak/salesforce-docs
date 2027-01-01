---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8af9894098429467221ae804291e324b7ebd5673aa994212bca350bca04f29b4
title: InsProductAsyncRatingService:startAsyncRating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductasyncratingservicestartasyncrating.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicestartasyncrating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe11baa883c7cc3384356b87aa653a2b01b2a62e730244cfd413d7c7a918ccd
description: Asynchronously calculate product prices based on a list of product IDs.
products:
  - Insurance
release: "264"
---
# InsProductAsyncRatingService:startAsyncRating

Asynchronously calculate product prices based on a list of product IDs.

Class: `InsProductAsyncRatingService`

Method: `startAsyncRating`

This service is built for Group Benefit Large Volume Product Rating use cases.

## How It Works

1. The service takes a list of product IDs.
2. The service determines if each product is configured for Census Based Rating or Summary Based Rating (based on the `PricingStrategyType__c` field) .
3. The service calls the `InsuranceRatingPtc.rateCensus` service to calculate the price for all the products The `InsuranceRatingPtc.rateCensus` service is an asynchronous service so it doesn't return the price immediately. Instead, it returns an `asynRequestId` for each product.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126058e84">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126058e87">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e84 ">
              <code>groupClassIds</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e87 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">A list of group class IDs. The sequence should be the same as <code>productIds</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e84 ">
              <code>productCategories</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e87 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">A list of product categories. The sequence should be the same as <code>productIds</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e84 ">
              <code>productIds</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e87 ">
              <p>Required. </p>
              <p style="margin-bottom:0;">A list of the product IDs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e84 ">
              <code>userInputs</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e87 ">
              <p>Required.</p>
              <p>The set of input data the rating procedure uses to get the price of the product.</p>
              <p>For a Map &lt;String, Object&gt;, the same set of input data is used for all of the products.</p>
              <p>For a List&lt;Map&lt;String, Object&gt;&gt;, the size of the List should be the same as the size of <code>productIds</code>. If some products don't have a <code>userInput</code>, add a {} in the List.</p>
              <p style="margin-bottom:0;">Selecting coverages with <code>CoverageProductCode.isSelected</code> isn't supported, but it is taken into consideration when calculating pricing.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126058e193">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126058e196">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e193 ">
              <code>censusId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e196 ">
              <p style="margin-bottom:0;">Required.</p>
              <p style="margin-bottom:0;">The ID of the group census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e193 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126058e196 ">
              <p>The effective date used for rating.</p>
              <p>Uses the "YYYY-MM-DD HH:MM:SS" format.</p>
              <p style="margin-bottom:0;">Default is today's date.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
  "productIds": ["01tRO000000k6RyYAI", "01t8a000006UC27AAG"],
  "userInputs": [{
                    "DentalCoverage.copay": 100
                 }, {
                    "CancerCoverage.deductible": 2000
   }],
   "groupClassIds": ["0rEDI0000000IEe2AM", "0rEDI0000000IEe4Hr"],
   "productCategories": ["Dental", "Medical"]
}
```

## Options JSON

Here's the sample options JSON:

```json
{     
  "censusId": "0rfRO00000009WTYAY",
  "effectiveDate": "2023-06-22 00:00:00",
  "calculateTaxesAndFees": true
}

```

## Output JSON

Here's the sample output JSON:

```json
{
  "asyncRequestId": {
    "01tRO000000k6RyYAI": "8zk9f00000Q5jUEHNS",
    "01t8a000006UC27AAG": "8zk9f00000Q5jUEYHQ"
  }
}
```