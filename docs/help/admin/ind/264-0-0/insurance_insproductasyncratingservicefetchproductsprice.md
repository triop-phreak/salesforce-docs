---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c494eeaac767ccb3cb64b309ba132217e28952a0b940bfd2d91a9d9c45350acb
title: InsProductAsyncRatingService:fetchProductsPrice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductasyncratingservicefetchproductsprice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchproductsprice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7584186410f056a621ce73d83dfa86355cfba6011b3b22174bcbbf6036c32a80
description: Use this service to fetch asynchronous rating results.
products:
  - Insurance
release: "264"
---
# InsProductAsyncRatingService:fetchProductsPrice

Use this service to fetch asynchronous rating results.

Class: `InsProductAsyncRatingService`

Method: `fetchProductsPrice`

This service is built for group benefits large group quoting use cases.

## How It Works

1. This service takes the ID of an insurance rating request as input.
2. The service queries the stored rating request and retrieves info including the status, rated product IDs, rating options, rating inputs, and rating outputs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Prices for rated products are provided by the service only if the rating request has a status of Completed or Rated.
3. The service calculates the total prices for each root product based on the rating outputs.
4. If the `includeProductJson` option is set to `false`, a price map for all rated products is returned. If the `includeProductJson` option is set to `true`, a product JSON is returned.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d277342e89">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d277342e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e89 ">
              <code>requestId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e92 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of the insurance
                rating request. This ID is generated when the asynchronous rating process
                starts.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d277342e135">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d277342e138">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e135 ">
              <code>includeMemberPrices</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e138 ">
              <p>Indicates whether to include the member-level prices in
                the output.</p>
              <p style="margin-bottom:0;">The default value is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e135 ">
              <code>includeProductJson</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e138 ">
              <p>Indicates whether to include the product JSON in the
                response. </p>
              <p>The default value is <code>false</code>.</p>
              <p style="margin-bottom:0;">When
                this option is <code>true</code>, the output
                contains a large JSON node which requires additional processing time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e135 ">
              <code>includeRawCalculationResult</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d277342e138 ">
              <p>Indicates whether to include the raw calculation result
                in the response.</p>
              <p>The default value is <code>false</code>.</p>
              <p style="margin-bottom:0;">This
                option is only valid when <code>includeProductJson</code> is set to <code>true</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
 "requestId": "8zkRO000000004D",
}
```

## Options JSON

Here's the sample options JSON:

```json
{     
  "includeProductJson": false,
  "includeRawCalculationResult": false,
  "includeMemberPrices": false
}
```

## Output JSON

Here's the sample output JSON:

```json
{
  "productPriceMap": {
    "parsedCalcData": {
      "01t8c00000PLIiEAAX": {
        "01t8c00000PLIiEAAX": {
          "MedicalCalcMatrixAgeBased__QuotePremium":1020.0
        }
      },
      "01t8c00000P49yeAAB":{
        "01t8c00000P49yeAAB": {
          "DentalPremiumCalcMatrixAgeBased__QuotePremium":325.0
        }
      }
    }
  },
  "Status":"Completed"
}
```

## Output JSON with Product JSON

Here's the sample output JSON with product JSON:

```json
{
  "result": {
    "totalSize": 2,
    "records": [
      {
        "nameResult": {
          "childProducts": {},
          "attributeCategories": {}
        },
        "fields": {
          "Price": 325.0,
          "currencySymbol": "$",
          "currencyCode": "USD",
          "productId": "01t8c00000P49yeAAB",
          "ParentClassCode__c": null,
          "ParentClassId__c": null,
          "TotalInsuredFormula__c": null,
          "Term__c": null,
          "PricingFormula__c": "aggTotalPrem",
          "IsConfigurable__c": true,
          "RecordTypeName__c": "Product",
          "PricingSource__c": null,
          "ImageId__c": null,
          "Tier__c": null,
          "IsRecommended__c": false,
          "RateBandId__c": null,
          "SubType__c": null,
          "Type__c": null,
          "MarketSegment__c": null,
          "LineOfBusiness__c": "Group Benefits",
          "ProductCode": "dentalPremium",
          "Family": null,
          "Description": null,
          "Name": "dentalPremium",
          "Id": "01t8c00000P49yeAAB",
          "CalculatedPriceData": {
            "aggTotalPrem": 325.0,
            "DentalPremiumCalcMatrixAgeBased__QuotePremium": 325.0
          }
        },
        "displaySequence": -1
      },
      {
        "nameResult": {
          "childProducts": {},
          "attributeCategories": {}
        },
        "fields": {
          "Price": 1020.0,
          "currencySymbol": "$",
          "currencyCode": "USD",
          "productId": "01t8c00000PLIiEAAX",
          "ParentClassCode__c": null,
          "ParentClassId__c": null,
          "TotalInsuredFormula__c": null,
          "Term__c": null,
          "PricingFormula__c": "aggTotalPrem",
          "IsConfigurable__c": true,
          "RecordTypeName__c": "Product",
          "PricingSource__c": null,
          "ImageId__c": null,
          "Tier__c": null,
          "IsRecommended__c": false,
          "RateBandId__c": null,
          "SubType__c": null,
          "Type__c": "Medical",
          "MarketSegment__c": null,
          "LineOfBusiness__c": "Group Benefits",
          "ProductCode": "MEDICAL",
          "Family": null,
          "Description": null,
          "Name": "Medical",
          "Id": "01t8c00000PLIiEAAX",
          "CalculatedPriceData": {
            "aggTotalPrem": 325.0,
            "MedicalCalcMatrixAgeBased__QuotePremium": 325.0
          }
        },
        "displaySequence": -1
      }
    ]
  },
  "Status": "Completed"
}
```