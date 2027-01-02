---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90458e1b23202c622885cc9594a605f4b8b7787f2e2c7f5ab9b1fee8f73f2232
title: Product Classification Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-classification-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ab3b0b855f7746b420ba1ad9dcff7dee375aefd36f40eeffaa412805e04ed07
products:
  - Revenue Cloud
---

# Product Classification Details

Output representation that contains the details of a single product classification, including its attributes and categories.

## JSON Example


```nolang
{
  "id": "dummyId",
  "name": "Dummy Product Classification",
  "code": "DUMMY_CODE",
  "attributeCategories": [{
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
        }],
  "attributes": [{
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
        }]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributeCategories`|[Product Classification Attribute Category](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-category-output.md)[]|List of attribute categories applicable to the product classification.|Small, 66.0|66.0|
|`attributes`|[Product Classification Attribute Definition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-definition-output.md)[]|List of uncategorized attributes applicable to the product classification.|Small, 66.0|66.0|
|`code`|String|Code of the product classification.|Small, 66.0|66.0|
|`id`|String|ID of the product classification.|Small, 66.0|66.0|
|`name`|String|Name of the product classification.|Small, 66.0|66.0|

