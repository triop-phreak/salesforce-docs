---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b08d050ae317d019324e28f63c2d3e3725e6e7739d569c9a1c0d1f4394a0d258
title: ConnectApi.InsProductDiscoveryValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-product-discovery-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-product-discovery-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2910c4092e0e06a71b10dd27651b24c7fdd6b54e014a1ccf4c8b352c51490755
products:
  - Insurance
---

# ConnectApi.InsProductDiscoveryValidationInputRepresentation

Input representation of the product to validate for discovery setup. Identify the product by ID, product code, or developer name.

Specify at least one of `productId`, `productCode`, or `productName`. If none is provided, validation fails with error code `SF-INS-DSAV-00038`.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`productCode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Product code used to look up the insurance product to validate for discovery setup.|Required if `productId` and `productName` aren't specified|68.0|
|`productId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Product2 ID of the insurance product to validate for discovery setup.|Required if `productCode` and `productName` aren't specified|68.0|
|`productName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Developer name used to look up the insurance product to validate for discovery setup.|Required if `productId` and `productCode` aren't specified|68.0|

