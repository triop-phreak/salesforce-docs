---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 373f31aebfe5b03e3f127951989d79abd02d566f305d0eac2ac07ff8c9d0caa5
title: ConnectApi.InsuranceGroupPlanUiTreatmentOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-plan-ui-treatment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-plan-ui-treatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b6cfc2aa2471e2f13dfa92ecc4fc99e973b1c70df61112254c39a52fde77927
products:
  - Insurance
---

# ConnectApi.InsuranceGroupPlanUiTreatmentOutputRepresentation

Output representation of a UI treatment returned by the configurator for a plan or coverage.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`details`|Map\<String, String>|UI treatment details in key-value pairs, including keys such as planId, productId, prcId, attributeCode, and attributeValue.|68.0|
|`uiTreatmentTarget`|String|UI treatment target, such as product, attribute, component, quantity, and attribute_picklist_value.|68.0|
|`uiTreatmentType`|String|Type of UI action to perform, such as hide or disable.|68.0|

