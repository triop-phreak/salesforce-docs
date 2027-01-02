---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 210f2060f30c918b5c73cb77b41880762d6ff296bf247cbbd99cce4890d3df69
title: Field Mapping for RiskScoreInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-riskscoreinteraction.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscoreinteraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e27ba16a4c241a0ed6de3457f40a244419ca98667de49d6ebbe3a0ac587e206d
products:
  - Health
---

# Field Mapping for RiskScoreInteraction

Fields in the RiskScoreInteraction object on the Health Cloud managed package map to the fields in the CondIntrctnHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreInteraction object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|IsActive|Checkbox|CondIntrctnHlthRskAdjFctr.IsActive|Boolean|
|YearSpan|Text|CondIntrctnHlthRskAdjFctr.PublishedYear|Integer|
|ApplyIfDisabled|Checkbox|CondIntrctnHlthRskAdjFctr.IsDisabled|Boolean|
|HasConditions|Text|CondIntrctnHlthRskAdjFctr.ConditionCodeList|Text|
|InteractingConditions|Text|CondIntrctnHlthRskAdjFctr.InteractingCondCodeList|Text|
|CommunityFBDualAged|Number|CondIntrctnHlthRskAdjFctr.CommunityFullBnftDualAged|Double|
|CommunityFBDualDisabled|Number|CondIntrctnHlthRskAdjFctr.CmnyFullBnftDualDisabled|Double|
|CommunityNonDualAged|Number|CondIntrctnHlthRskAdjFctr.CommunityNonDualAged|Double|
|CommunityNonDualDisabled|Number|CondIntrctnHlthRskAdjFctr.CommunityNonDualDisabled|Double|
|CommunityPBDualAged|Number|CondIntrctnHlthRskAdjFctr.CmnyPartialBenefitDualAged|Double|
|CommunityPBDualDisabled|Number|CondIntrctnHlthRskAdjFctr.CmnyPartialBnftDualDsbl|Double|
|Community|Number|CondIntrctnHlthRskAdjFctr.Community|Double|
|Institutional|Number|CondIntrctnHlthRskAdjFctr.Institutional|Double|

