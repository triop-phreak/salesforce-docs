---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bbbfaf4eec410dca175228442bc3275bef8d83e97a627d8de819f47ab637912
title: ConnectApi.InsProductModelValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-product-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-product-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21625f925ceb7e322fc7031be0668affc2cc6c2b573870ec86c115d220c5cabb
products:
  - Insurance
---

# ConnectApi.InsProductModelValidationInputRepresentation

Input representation of the details to validate an insurance product model.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`productId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the root insurance product for which you want to validate the model setup. The method validates this product and all associated products in its hierarchy, including direct children, component groups, and classification-based children.|Required|68.0|

