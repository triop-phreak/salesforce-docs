---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dd875c0edf16a4a552997d91b73f76659df3fa8125d157304f40399fee80039
title: ConnectApi.InsCMLModelValidationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-ins-cml-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-ins-cml-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231a7668b160abb30d1063a6a0fd656c0e28202e284287f2a0765c898451ebe7
products:
  - Insurance
---

# ConnectApi.InsCMLModelValidationInputRepresentation

Input representation of the insurance products and related records to validate against the active CML model.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`productClauseIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of insurance product clause IDs to validate against the active CML model identified by `productIds`.|Optional|68.0|
|`productIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of root product IDs to be validated. For each ID, the method verifies that the product has an active CML model associated with it.|Required|68.0|
|`productSurchargeIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of product surcharge IDs to validate against the active CML model that’s identified by `productIds`. For each surcharge, the method checks whether the record exists, and whether every segment of its `ProductPath` is referenced by the active CML association. Don’t specify this property if you don’t want to validate surcharges for the products.|Optional|68.0|
|`underwritingRuleIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|List of underwriting rule IDs to validate against the active CML model identified by `productIds`.|Optional|68.0|

