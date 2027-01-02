---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab58931c2bb102c96023a1b786d1ea80567806db287065aa7948cbdbf515ce4f
title: Field Mapping for RiskScoreAgeBandContinuedEnrollee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-riskscagebandcondenrollee.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscagebandcondenrollee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9123dc9a01ab7586d7f9e81d21cdda75f288d25560885240e9174831f07d68f0
products:
  - Health
---

# Field Mapping for RiskScoreAgeBandContinuedEnrollee

Fields in the RiskScoreAgeBandContinuedEnrollee object on the Health Cloud managed package map to the fields in the AgeBandHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreAgeBandContinuedEnrollee object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|IsActive|Checkbox|AgeBandHlthRskAdjFctr.IsActive|Boolean|
|YearSpan|Text|AgeBandHlthRskAdjFctr.PublishedYear|Integer|
|AgeBandFrom|Number|AgeBandHlthRskAdjFctr.AgeBandStart|Double|
|AgeBandTo|Number|AgeBandHlthRskAdjFctr.AgeBandEnd|Double|
|CommunityFBDualAged|Number|AgeBandHlthRskAdjFctr.CommunityFullBnftDualAged|Double|
|CommunityFBDualDisabled|Number|AgeBandHlthRskAdjFctr.CmnyFullBnftDualDisabled|Double|
|CommunityNonDualAged|Number|AgeBandHlthRskAdjFctr.CommunityNonDualAged|Double|
|CommunityNonDualDisabled|Number|AgeBandHlthRskAdjFctr.CommunityNonDualDisabled|Double|
|CommunityPBDualAged|Number|AgeBandHlthRskAdjFctr.CmnyPartialBenefitDualAged|Double|
|CommunityPBDualDisabled|Number|AgeBandHlthRskAdjFctr.CmnyPartialBnftDualDsbl|Double|
|Community|Number|AgeBandHlthRskAdjFctr.Community|Double|
|Institutional|Number|AgeBandHlthRskAdjFctr.Institutional|Double|
|Gender|Picklist|AgeBandHlthRskAdjFctr.Gender|Picklist|

