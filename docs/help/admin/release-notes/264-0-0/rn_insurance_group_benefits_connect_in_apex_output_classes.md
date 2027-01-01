---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76db6114b2be523a9bed65d675bc69f6f80623b18cf1268571766a29c2d67c07
title: Changed Connect in Apex Output Classes in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_connect_in_apex_output_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_connect_in_apex_output_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d626a4c63bc1cb37995b70ce9a3b4bd933e0d99c2f4feb68a4bcade1e7038bf
description: Use these new values to review off-contract coverage details and configurator results for group census member plans.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Output Classes in Group Benefits

Use these new values to review off-contract coverage details and configurator results for group census member plans.

ConnectApi.InsuranceGroupPlanOutputRepresentation

This output class has these new properties.

- `errors`—Errors for this plan or coverage returned by the configurator.
- `productCode`—Product code returned for off-contract coverages when the contract group plan ID isn’t available.
- `uiTreatments`—UI treatments for this plan or coverage returned by the configurator.

ConnectApi.InsuranceGroupPlanUiTreatmentOutputRepresentation

This output class has these new properties.

- `details`—UI treatment details in key-value pairs, including keys such as planId, productId, prcId, attributeCode, and attributeValue.
- `uiTreatmentTarget`—UI treatment target, such as product, attribute, component, quantity, and attribute\_picklist\_value.
- `uiTreatmentType`—Type of UI action to perform, such as hide or disable.