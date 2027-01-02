---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aeb2327513e9151a975579433a9a81770346156260a4af516f0f3474e7f30e3
title: Field Mapping for RiskScoreAgeBandNewEnrollee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-riskscragebdnewenrollee.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscragebdnewenrollee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 040d8690f836fe60645223b6025783d3cb4e215b942f860f4228621d45aab9cf
products:
  - Health
---

# Field Mapping for RiskScoreAgeBandNewEnrollee

Fields in the RiskScoreAgeBandNewEnrollee object on the Health Cloud managed package map to the fields in the AgeBandHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreAgeBandNewEnrollee object to the platform data model, refer to the field mapping.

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

