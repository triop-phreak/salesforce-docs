---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c5835aaacfb11926f0c5087e820cde07780afe971a9faf6cc7f344f15c8c81
title: InsProductAsyncRatingService:repriceProduct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductasyncratingservicerepriceproduct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicerepriceproduct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4f5ba749bd2ca8cffedb88b0981634ab74b8a90f2240e23df7c6a1ab85fce8f
description: Asynchronously recalculate the price of a product based on selectedProduct JSON and userInput.
products:
  - Insurance
release: "264"
---
# InsProductAsyncRatingService:repriceProduct

Asynchronously recalculate the price of a product based on `selectedProduct` JSON and `userInput`.

Class: `InsProductAsyncRatingService`

Method: `repriceProduct`

This service is built for Group Benefit Large Volume Product Rating use cases.

## How It Works

1. This service takes `selectedProduct` JSON, `userInput`, and the `censusId`
2. Next, the service looks at the product to determine if it's configured for Census Based Rating or Summary Based Rating (based on the `PricingStrategyType__c` field).
3. The service calls the `InsuranceRatingPtc.rateCensus` Core service to calculate the price for all the products. The `InsuranceRatingPtc.rateCensus` service is an asynchronous service so it doesn't return the price immediately. Instead, it returns an `asyncRequestId`.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114091e98">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114091e101">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e98 ">
              <code>groupClassIds</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e101 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">A list of group class IDs. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e98 ">
              <code>productCategories</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e101 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">A list of product categories. The sequence should be the same as <code>productIds</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e98 ">
              <code>selectedProduct</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e101 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The product to be repriced.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e98 ">
              <code>userInputs</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e101 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114091e203">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114091e206">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e203 ">
              <code>censusId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e206 ">
              <p style="margin-bottom:0;">Required.</p>
              <p style="margin-bottom:0;">The ID of the group census.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e203 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e206 ">
              <p>The effective date used for rating.</p>
              <p>Uses the "YYYY-MM-DD HH:MM:SS" format.</p>
              <p style="margin-bottom:0;">Default is today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e203 ">
              <code>evalOptionalCoverageRelationship</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e206 ">Determines whether to evaluate optional coverages available for a participant based on their relationship to the primary census member. If this option is set to <code>true</code>, the service first calls <code>updateOptionalCovIsSelectedField</code>, and then calls <code>repriceProduct</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e203 ">
              <code>ruleAttributeSetValues</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e206 ">Determines whether to run Set Value rules. If this option is set to <code>true</code>, the service runs attribute Set Value rules before calling the pricing engine.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e203 ">
              <code>validateCoverageSelection</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114091e206 ">Determines whether to run coverage validation rules on the selected coverages. When this option is set to <code>true</code>, the service calls <code>InsuranceSelectValidationService</code> before calling <code>repriceProduct</code>.</td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
 "userInputs": {"DentalCoverage.copay": 100},
 "groupClassIds": ["0rEDI0000000IEe2AM", "0rEDI0000000IEe4Hr"],
 "productCategories": ["Dental"],
 "selectedProduct": {
   "records": [
    {
      "displaySequence": -1,
      "CalculatedPriceData": {
        "2015 Lexus LX250": {
          " DRIVER.FN": null,
          "AUTO.instanceKey": "2015 Lexus LX250",
          "totalPrice": 1650,
          "comprehensiveTotal": 500,
          "collisionTotal": 500,
          "liabilityTotal": 650,
          "totalTotal": 400,
          "perAccidentTotal": 150,
          "perPersonTotal": 100,
          "ID": "1"
        }
      },
      "Id": "01tB0000001qc4JIAQ",
      "Name": "Auto Root",
      "ProductCode": "AUTOROOT",
      "IsRecommended__c": false,
      "RecordTypeName__c": "Product",
      "IsConfigurable__c": false,
      "PricingFormula__c": "SUM(liabilityTotal + comprehensiveTotal + collisionTotal + stateTotal)",
      "Term__c": "Annual",
      "TotalInsuredFormula__c": "SUM(AUTO.carValue)",
      "productId": "01tB0000001qc4JIAQ",
      "currencyCode": "USD",
      "currencySymbol": "$",
      "Price": 1000,
      "totalSumInsured": 0,
      "taxesAndFees": [
        {
          "calculatedAmount": 100,
          "currencySymbol": "$",
          "currencyCode": "USD",
          "Type__c": "Fee",
          "RatingType__c": "Amount",
          "ProcedureSource__c": null,
          "ProcedureName__c": null,
          "ProcedureFormula__c": null,
          "Percent__c": null,
          "JurisdictionId__c": null,
          "IsRefundable__c": false,
          "Condition__c": null,
          "Amount__c": 100,
          "Name": "acaf9c93-67b1-5a94-c98f-e7a1387361f1",
          "Id": "a4OB0000000ErbeMAC"
        },
        {
          "calculatedAmount": 50,
          "currencySymbol": "$",
          "currencyCode": "USD",
          "Type__c": "Tax",
          "RatingType__c": "Percent",
          "ProcedureSource__c": null,
          "ProcedureName__c": null,
          "ProcedureFormula__c": null,
          "Percent__c": 5,
          "JurisdictionId__c": null,
          "IsRefundable__c": true,
          "Condition__c": null,
          "Amount__c": null,
          "Name": "c4b50dd7-7b28-27c0-8b9f-87cd68e6a478",
          "Id": "a4OB0000000ErbfMAC"
        }
      ],
      "taxAmount": 160,
      "feeAmount": 145,
      "totalTaxFeeAmount": 305,
      "childProducts": {
        "totalSize": 2,
        "records": [
          {
            "displaySequence": 1,
            "Id": "01tB0000001qc5lIAA",
            "Name": "Collision Deductible Waiver",
            "Description": "We waive your Collision deductible when you're in an accident caused by a driver who has no insurance.",
            "ProductCode": "COL_WAIVER",
            "IsRecommended__c": false,
            "RecordTypeName__c": "CoverageSpec",
            "IsConfigurable__c": true,
            "productId": "01tB0000001qc5lIAA",
            "pciId": "a4bB0000000CzkzIAC",
            "isOptional": false,
            "isSelected": true,
            "attributeCategories": {
              "totalSize": 1,
              "records": [
                {
                  "displaySequence": 1981,
                  "Code__c": "AUTO_COVERAGE",
                  "Name": "Auto Coverage",
                  "productAttributes": {
                    "totalSize": 1,
                    "records": [
                      {
                        "code": "DED_WAIVER",
                        "dataType": "text",
                        "inputType": "dropdown",
                        "multiselect": false,
                        "required": false,
                        "readonly": false,
                        "disabled": false,
                        "filterable": true,
                        "label": "Collision Deductible Waiver",
                        "displaySequence": 3,
                        "hasRules": false,
                        "hidden": false,
                        "values": [
                          {
                            "id": "0",
                            "label": "No coverage",
                            "readonly": false,
                            "disabled": false,
                            "value": "No coverage"
                          },
                          {
                            "id": "1",
                            "label": "$1,000 deductible",
                            "readonly": false,
                            "disabled": false,
                            "value": "1000"
                          }
                        ],
                        "userValues": "No coverage"
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ]
 }
}
```

## Options JSON

Here's the sample options JSON:

```json

{     
  "censusId": "0rfRO00000009WTYAY",
  "effectiveDate": "2023-06-22 00:00:00"
}
```

## Output JSON

Here's the sample output JSON:

```json
{
  "asyncRequestId": {
    "01tRO000000k6RyYAI": "8zk9f00000Q5jUEHNS"
  }
}
```