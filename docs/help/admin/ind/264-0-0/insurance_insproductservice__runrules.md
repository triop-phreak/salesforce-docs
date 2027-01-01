---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f3bbb7fed4a021af69edd0c966409d5bc2b6e8f2466405e40ebf80db15a8dcb
title: "InsProductService: runRules"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice__runrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c186ac7abaf1de8868188f2ef00e95bef01b489b5ffaf6be60b87aa34894aa12
description: Use this service to run rules on a product without repricing that product.
products:
  - Insurance
release: "264"
---
# InsProductService: runRules

Use this service to run rules on a product without repricing that product.

Class: `InsProductService`

Method: `runRules`

## How It Works

1. The service searches the input JSON for the `selectedProduct` key.
2. Runs the rules on `selectedProduct` node.
    
    Which sets of rules get run depends on which remote options are set to true.
3. Returns the JSON with the results of the rules added to the `selectedProduct` node.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359116e96">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d359116e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>ruleAttributeSetValues</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>true</code>.</p>
              <p style="margin-bottom:0;">If true, service runs the attribute set value rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>evalOptionalCoverageRelationship</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to <code>false</code>.</p>
              <p style="margin-bottom:0;">When this option is set to <code>true</code>, the service evaluates the optional coverage relationship against the available rules and updates the <code>isSelected</code> flag on the affected optional coverage record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>runDefaultSelected</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">When set to true, runs default selected coverage rules for the selected product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>runEligibility</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to true, runs eligibility rules for the selected product.</p>
              <p style="margin-bottom:0;">If the rules evaluate to <code>false</code>, the service sets the <code>isEligible</code> node in the optional coverage to <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>runRequiredCoverage</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p style="margin-bottom:0;">When set to true, runs optional coverage required coverage rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e96 ">
              <p style="margin-bottom:0;">
                <code>validateCoverageSelection</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d359116e102 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Defaults to false.</p>
              <p>When this option is set to <code>true</code>, the service validates the optional coverage selection against available rules.</p>
              <p style="margin-bottom:0;">The service adds a message node to the affected optional coverage record if the rule evaluates to false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service looks for a product object in the `selectedProduct` key in its input JSON. This object can be created by other services like `getRatedProducts`. It includes the root product, child products, and grandchild products.

This example contains only one input node before the service runs the rules.

```

"Name": "Accidental Death",
                    "Description": "An accidental death benefit rider also known as a double indemnity clause provides a higher death benefit to the beneficiaries of the policy in case the insured dies because of an accident. The death benefit is generally a multiple of the face value of the base coverage.",
                    "Family": "Individual Life",
                    "ProductCode": "ADDCOV",
                    "LineOfBusiness__c": "Individual Health",
                    "Type__c": "Coverages",
                    "IsRecommended__c": false,
                    "PricingSource__c": "premiumADD",
                    "RecordTypeName__c": "CoverageSpec",
                    "IsConfigurable__c": true,
                    "productId": "01t1U000000OEamQAG",
                    "pciId": "a2w1U0000001G4YQAU",
                    "selectValidationCriteria": "[{"expression":"WOP.isSelected == true","code":"code_0"}]",
                    "selectValidationMessage": "[{"message":"WOP must be true","severity":"INFO","code":"code_0"}]",
                    "isOptional": true,
                    "isSelected": true,
                    "parentInstanceKey": "Jack Kirkland",
                    "Price": 358,
                    "pathFromRoot": "[0].childProducts.records[2].childProducts.records[2]",
                    "formattedParentInstanceKey": "jack-kirkland",
                    "parentProductName": "Jack Kirkland",
                    "originalIndex": 2,
                    "numberCategories": 18,
                    "numberAttributes": 18,
                    "popoverOpen": false,
                    "isOriginalOptional": true,
                    "isAddedOptional": true,
                    "showTypeHeader": true,
                    "displaySequence": 1                 
```

## preTransformBundle Alternative

Alternately, you can define an Omnistudio Data Mapper transform that maps the data that's passed into the input JSON into the form the service needs. This Data Mapper’s output JSON is the `selectedProducts` node required by `runRules`. When you add this service to an OmniScript, set `preTransformBundle` to the name of the Data Mapper to have the service use the Data Mapper.

## Output JSON

The service returns the same JSON structure as that in the `selectedProduct` node with the results of the rules run. See [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.") for details about the contents and structure of this object.

This example contains only one output node after the service runs the rules with the results of the rules run.

```
"messages": [
                    {
                      "code": "code_0",
                      "severity": "INFO",
                      "message": "WOP must be true"
                    }
                  ],
                  "displaySequence": 1,
                  "lastNonOptional": true,
                  "firstOptional": true,
                  "Id": "01t1U000000OEamQAG",
                  "Name": "Accidental Death",
                  "Description": "An accidental death benefit rider also known as a double indemnity clause provides a higher death benefit to the beneficiaries of the policy in case the insured dies because of an accident. The death benefit is generally a multiple of the face value of the base coverage.",
                  "Family": "Individual Life",
                  "ProductCode": "ADDCOV",
                  "LineOfBusiness__c": "Individual Health",
                  "Type__c": "Coverages",
                  "IsRecommended__c": false,
                  "PricingSource__c": "premiumADD",
                  "RecordTypeName__c": "CoverageSpec",
                  "IsConfigurable__c": true,
                  "productId": "01t1U000000OEamQAG",
                  "pciId": "a2w1U0000001G4YQAU",
                  "selectValidationCriteria": "[{"expression":"WOP.isSelected == true","code":"code_0"}]",
                  "selectValidationMessage": "[{"message":"WOP must be true","severity":"INFO","code":"code_0"}]",
                  "isOptional": true,
                  "isSelected": true,
                  "parentInstanceKey": "Jack Kirkland",
                  "Price": 358,
                  "pathFromRoot": "[0].childProducts.records[2].childProducts.records[2]",
                  "formattedParentInstanceKey": "jack-kirkland",
                  "parentProductName": "Jack Kirkland",
                  "originalIndex": 2,
                  "numberCategories": 18,
                  "numberAttributes": 18,
                  "popoverOpen": false,
                  "isOriginalOptional": true,
                  "isAddedOptional": true,
                  "showTypeHeader": true,                                             
```