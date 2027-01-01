---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69444cd4d8c8057ac30023b4b9b6de3b2a2bc725a3897a1a424df031756425d5
title: InsProductJSONService:updateUserValues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductjsonservice__updateuservalues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductjsonservice__updateuservalues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b087654de8f4b332445553987cd7ac7410fab8ecf04be902a9b950fe026b1f5
description: Use this service to update the userValues of specified attributes in a product JSON, based on changes a user has made. You can also use this service to update where the JSON node is in the hierarchy.
products:
  - Insurance
release: "264"
---
# InsProductJSONService:updateUserValues

Use this service to update the `userValues` of specified attributes in a product JSON, based on changes a user has made. You can also use this service to update where the JSON node is in the hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note This service can be used to update the JSON, but will not change the product definition itself.

Class: `InsProductJSONService`

Method: `updateUserValues`

## How It Works

1. Uses the `inputKey` and `attributeValues` to find the node in the input JSON with the attributes to be updated.
2. If `productCode` and/or `attributeCode` are set, the service filters the JSON to match.
3. Validates the new attribute value against possible attribute values, if `validate = true`.
4. Returns the product JSON with the updated attributes.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153000e111">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153000e117">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p>The key this service uses to find the part of the product JSON to work with.</p>
              <p style="margin-bottom:0;">The default value is <code>inputKey</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>productCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p style="margin-bottom:0;">Finds attributes directly associated with this <code>productCode</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>attributeCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p style="margin-bottom:0;">Finds the attribute specified by this <code>attributeCode</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>patternMatch</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p>True/false</p>
              <p>Works with a partial value specified for atttributeCode to find an attribute.</p>
              <p style="margin-bottom:0;">Default = <code>false</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>instanceKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p style="margin-bottom:0;">Finds the attributes associated with the product (and the child products) that has this <code>instanceKey</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e111 ">
              <p style="margin-bottom:0;">
                <code>validate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153000e117 ">
              <p>True/false</p>
              <p>Validates new attribute values against all allowed values for a given attribute before updating the JSON.</p>
              <p style="margin-bottom:0;">Default = <code>false</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service takes a typical product JSON it identifies using the `inputKey` and `attributeValues` in the form of a map of the `attributeCode` and the new `userValues`.

To learn how product JSONs are structured, see [Product JSON Structure Model](https://help.salesforce.com/s/articleView?id=ind.insurance_product_json_structure_model_609451.htm&release=264.0.0&type=5 "The product JSON object provides a portable product data object for runtime use between services and templates.").

From the example below, the attributes value of `liveCoverageAmt` is $250,000. And in "attributeValues" it is to be changed to $500,000.

```
{
  "inputKey": {
    "totalSize": 1,
    "records": [
      {
        "Name": "Product1",
        "ProductCode": "Product1",
        "attributeCategories": {
          "totalSize": 1,
          "records": [
            {
              "displaySequence": 449,
              "id": "a0O6A000001XFIPUA4",
              "Name": "Life Terms",
              "Code__c": "LIFETERMS",
              "productAttributes": {
                "totalSize": 1,
                "records": [
                  {
                    "code": "lifeCoverageAmt",
                    "dataType": "text",
                    "inputType": "dropdown",
                    "multiselect": false,
                    "required": false,
                    "readonly": false,
                    "disabled": false,
                    "filterable": true,
                    "attributeId": "a0P6A0000032HllUAE",
                    "label": "Coverage Amount",
                    "displaySequence": 1,
                    "hasRules": false,
                    "hidden": false,
                    "values": [
                      {
                        "id": "0",
                        "label": "$250,000",
                        "readonly": false,
                        "disabled": false,
                        "value": "250000"
                      },
                      {
                        "id": "1",
                        "label": "$500,000",
                        "readonly": false,
                        "disabled": false,
                        "value": "500000"
                      },
                      {
                        "id": "2",
                        "label": "$1,000,000",
                        "readonly": false,
                        "disabled": false,
                        "value": "1000000"
                      }
                    ],
                    "userValues": "250000",
                    "parentProductId": "a2mf4000000kYR7AAM",
                    "parentProductCode": "InsLife",
                    "originalAttributeIndex": 0,
                    "originalCategoryIndex": 1,
                    "originalProductIndex": 1,
                    "pathFromChild": "attributeCategories.records[1].productAttributes.records[0]",
                    "pathFromRoot": ""pathFromRoot": "childProducts.records[1].attributeCategories.records[1].productAttributes.records[0]""
                  }
                ]
              }
            }
          ]
        }
      }
    ]
  },
  "attributeValues": {
    "lifeCoverageAmt": "500000"
  }
}
```

## Output JSON

The service returns an updated product JSON with the new attribute values under the `result` key and information about the original attribute value.

In the following example, the value for the `liveCoverageAmt` attribute was changed from $250,000 to $500,000.

```
{
  "records": [
    {
      "attributeCategories": {
        "records": [
          {
            "productAttributes": {
              "records": [
                {
                  "pathFromRoot": ""pathFromRoot": "childProducts.records[1].attributeCategories.records[1].productAttributes.records[0]"",
                  "pathFromChild": "attributeCategories.records[1].productAttributes.records[0]",
                  "originalProductIndex": 1,
                  "originalCategoryIndex": 1,
                  "originalAttributeIndex": 0,
                  "parentProductCode": "InsLife",
                  "parentProductId": "a2mf4000000kYR7AAM",
                  "userValues": "500000",
                  "values": [
                    {
                      "value": "250000",
                      "disabled": false,
                      "readonly": false,
                      "label": "$250,000",
                      "id": "0"
                    },
                    {
                      "value": "500000",
                      "disabled": false,
                      "readonly": false,
                      "label": "$500,000",
                      "id": "1"
                    },
                    {
                      "value": "1000000",
                      "disabled": false,
                      "readonly": false,
                      "label": "$1,000,000",
                      "id": "2"
                    }
                  ],
                  "hidden": false,
                  "hasRules": false,
                  "displaySequence": 1,
                  "label": "Coverage Amount",
                  "attributeId": "a0P6A0000032HllUAE",
                  "filterable": true,
                  "disabled": false,
                  "readonly": false,
                  "required": false,
                  "multiselect": false,
                  "inputType": "dropdown",
                  "dataType": "text",
                  "code": "lifeCoverageAmt"
                }
              ],
              "totalSize": 1
            },
            "Code__c": "LIFETERMS",
            "Name": "Life Terms",
            "id": "a0O6A000001XFIPUA4",
            "displaySequence": 449
          }
        ],
        "totalSize": 1
      },
      "ProductCode": "Product1",
      "Name": "Product1",
      "displaySequence": -1
    }
  ],
  "totalSize": 1
}
```