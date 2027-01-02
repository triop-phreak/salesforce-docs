---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1869d3a0885962c333e39e63ee586f08b528775030aff1664fc9e95e1edb5b3d
title: Product Classification Details Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-classification-details-collection-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-details-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 464f244011614b4d16220bacf028bec25c32363ab825f098904966d287189c22
products:
  - Revenue Cloud
---

# Product Classification Details Collection

Output representation that contains a collection of product classification details along with any processing errors.

## JSON Example


```nolang
{
  "success": false,
  "errors": [
    {
      "errorCode": "INSUFFICIENT_ACCESS",
      "message": "Insufficient access rights on cross-reference ID"
    }
  ],
  "productClassifications": [
    {
      "id": "dummyId",
      "name": "Dummy Product Classification",
      "code": "DUMMY_CODE",
      "attributeCategories": [
        {
          "attributes": [
            {
              "attributeNameOverride": "Dummy_Attribute__c",
              "code": "ATTR_CODE_1",
              "dataType": "String",
              "defaultValue": "default",
              "description": "A dummy attribute for demonstration.",
              "developerName": "Dummy_Attribute",
              "displayType": "Text",
              "helpText": "Help text for dummy attribute",
              "id": "attrId1",
              "isConfigurable": true,
              "isHidden": false,
              "isPriceImpacting": false,
              "isReadOnly": false,
              "isRequired": false,
              "isValueCloneable": true,
              "label": "Dummy Attribute Label",
              "maximumCharacterCount": 100,
              "maximumValue": "100",
              "minimumCharacterCount": 1,
              "minimumValue": "1",
              "name": "Dummy Attribute",
              "sequence": 1,
              "status": "Active",
              "stepValue": "1"
            }
          ],
          "code": "GENERAL",
          "id": "catId1",
          "name": "General"
        }
      ],
      "attributes": [
        {
          "attributeNameOverride": "Dummy_Attribute__c",
          "code": "ATTR_CODE_1",
          "dataType": "String",
          "defaultValue": "default",
          "description": "A dummy attribute for demonstration.",
          "developerName": "Dummy_Attribute",
          "displayType": "Text",
          "helpText": "Help text for dummy attribute",
          "id": "attrId1",
          "isConfigurable": true,
          "isHidden": false,
          "isPriceImpacting": false,
          "isReadOnly": false,
          "isRequired": false,
          "isValueCloneable": true,
          "label": "Dummy Attribute Label",
          "maximumCharacterCount": 100,
          "maximumValue": "100",
          "minimumCharacterCount": 1,
          "minimumValue": "1",
          "name": "Dummy Attribute",
          "sequence": 1,
          "status": "Active",
          "stepValue": "1"
        }
      ]
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Catalog Management Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-p-c-m-error-output.md)[]|List of errors encountered during the processing of the API request.|Small, 66.0|66.0|
|`productClassifications`|[Product Classification Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-details-output.md)[]|List of product classification detail records that match the requested product classification IDs.|Small, 66.0|66.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or has failed (`false`).|Small, 66.0|66.0|

