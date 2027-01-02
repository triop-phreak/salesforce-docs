---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33d46c15070ae4610d339b257f6cf5199f355d93055b215258824e8a22b3cfb0
title: Plan Benefits Product Model (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-plan-benefits-product-model.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-plan-benefits-product-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f721671ec32e73d4be4e5c7ced9600323d51ff34d9324b993f602676ccca5f
products:
  - Insurance
---

# Plan Benefits Product Model (GET)

Get the product model details along with child components and their attributes for a given insurance policy coverage.

**note:** See [Prerequisites](http://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_modelling_prerequisites.htm&type=5) to define the product model structure. If this model isn't followed, the API throws an error.

## Resource

`{coverageId}` is a placeholder.


```nolang
/connect/insurance/brokerage/coverages/{coverageId}/benefits/product
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/coverages/0kPxx000000002fEAA/benefits/product
```

## Available Version

63.0

## HTTP Methods

GET

## Path Parameter for GET

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`coverageId`|String|ID of insurance policy coverage.|Required|63.0|

## Response Body for GET

[Plan Benefits Product Model](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-plan-benefits-product-model-output.md)

