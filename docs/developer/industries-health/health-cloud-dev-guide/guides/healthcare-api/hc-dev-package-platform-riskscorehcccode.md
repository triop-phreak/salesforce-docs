---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b10757cabed655be45375159902c9c62e504bceaf33278712f7de875725f62ef
title: Field Mapping for RiskScoreHCCCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-riskscorehcccode.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscorehcccode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab47530578dfbcc05afd11092c70ba74e84236d00f58b165aac14880bbe86d0f
products:
  - Health
---

# Field Mapping for RiskScoreHCCCode

Fields in the RiskScoreHCCCode object on the Health Cloud managed package map to the fields in the HierCondHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreHCCCode object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|HCCCode|Text|HierCondHlthRskAdjFctr.HierCondCategoryCode|Lookup(CodeSet)|
|IsActive|Checkbox|HierCondHlthRskAdjFctr.IsActive|Boolean|
|YearSpan|Text|HierCondHlthRskAdjFctr.PublishedYear|Integer|
|Description|Text|HierCondHlthRskAdjFctr.Condition|Text|
|ConditionCategory|Text|HierCondHlthRskAdjFctr.ConditionCategory|Picklist|
|OverriddenHCCCodes|Text|HierCondHlthRskAdjFctr.OverriddenCodes|Textarea|
|CommunityFBDualAged|Number|HierCondHlthRskAdjFctr.CommunityFullBnftDualAged|Double|
|CommunityFBDualDisabled|Number|HierCondHlthRskAdjFctr.CmnyFullBnftDualDisabled|Double|
|CommunityNonDualAged|Number|HierCondHlthRskAdjFctr.CommunityNonDualAged|Double|
|CommunityNonDualDisabled|Number|HierCondHlthRskAdjFctr.CommunityNonDualDisabled|Double|
|CommunityPBDualAged|Number|HierCondHlthRskAdjFctr.CmnyPartialBenefitDualAged|Double|
|CommunityPBDualDisabled|Number|HierCondHlthRskAdjFctr.CmnyPartialBnftDualDsbl|Double|
|Community|Number|HierCondHlthRskAdjFctr.Community|Double|
|Institutional|Number|HierCondHlthRskAdjFctr.Institutional|Double|

