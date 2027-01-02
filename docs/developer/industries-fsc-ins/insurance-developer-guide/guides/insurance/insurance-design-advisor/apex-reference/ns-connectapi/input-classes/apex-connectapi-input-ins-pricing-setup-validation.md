---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa3d0f410dbd47ee46842d541bcd6603498543483d9b3a453a181018cfce9c2d
title: ConnectApi.InsPricingSetupValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-pricing-setup-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-pricing-setup-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23d7918129bb9249ee14c78a6d527564843084b5eeba02a23de6fcebd393cc84
products:
  - Insurance
---

# ConnectApi.InsPricingSetupValidationInputRepresentation

Input representation of the quote, transaction type, and products to validate for pricing setup configuration.

Provide at least one of `quoteId`, `transactionType`, or `productIds` for meaningful validation. If none are provided, the method returns `isValid` as `true` with no errors.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`productIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of Product2 record IDs to validate for product-level procedure plan configuration.|Optional|68.0|
|`quoteId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Quote record ID. When provided, the quote’s transaction type and date context are used for quote-level validation.|Optional|68.0|
|`transactionType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Transaction type developer name. Used for quote-level validation when `quoteId` isn’t provided, or to override the quote’s transaction type.|Optional|68.0|

