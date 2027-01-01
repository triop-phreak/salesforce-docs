---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de15e3acfdcf71f21e4641aad2b64eefb953b97c3fb7ab1d40ba233574ac19e0
title: InsProductAsyncRatingService:fetchRepriceProductPrice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductasyncratingservicefetchrepriceproductprice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchrepriceproductprice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a09be97cd2eedba4038f3471b96755f0da447c93b4dd44c4cb202528cb5f123e
description: Use this service to fetch asynchronous rating results for a reprice product request.
products:
  - Insurance
release: "264"
---
# InsProductAsyncRatingService:fetchRepriceProductPrice

Use this service to fetch asynchronous rating results for a reprice product request.

Class: `InsProductAsyncRatingService`

Method: `fetchRepriceProductPrice`

This service is built for group benefits large group quoting use cases.

## How It Works

1. This service takes the ID of an insurance rating request as input.
2. The service queries the stored rating request and retrieves info including the status, rated product IDs, rating options, rating inputs, rating outputs and the `prodResultJson` associated with the `insuranceRatingRequestId`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Prices for rated products are provided by the service only if the rating request has a status of Completed or Rated.
3. The service calculates the total prices for the product associated with the submitted `repriceProduct` request.
4. The service returns the updated `prodResultJson`.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85620e89">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85620e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d85620e89 ">
              <code>requestId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85620e92 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of
                the insurance rating request. This ID is generated when the
                service is called.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85620e135">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85620e138">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d85620e135 ">
              <code>includeMemberPrices</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85620e138 ">
              <p>Indicates whether or not to include the
                member-level prices in the output.</p>
              <p style="margin-bottom:0;">The default
                value is <code>false</code>.</p>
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
  "includeMemberPrices": false
} 
```

## Output JSON

Here's the sample output JSON:

```json
{
    "Status": "Completed", 
    "result":
    {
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
    }
}
```