---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9df6066b0ec3dc082b812c10320ab4f34efa20e1d94df0ec497cbacb14f223e0
title: Field Mapping for RiskScoreMedicaidInteractions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-riskscoremediinteractions.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-riskscoremediinteractions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58f19ff690a73b3014a015ea4938c467672db17192f0e88d91ec82df87ff39ef
products:
  - Health
---

# Field Mapping for RiskScoreMedicaidInteractions

Fields in the RiskScoreMedicaidInteractions object on the Health Cloud managed package map to the fields in the PgmBasedHlthRskAdjFctr object in the platform. When you plan to migrate data from the RiskScoreMedicaidInteractions object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|IsActive|Checkbox|PgmBasedHlthRskAdjFctr.IsActive|Boolean|
|YearSpan|Text|PgmBasedHlthRskAdjFctr.PublishedYear|Integer|
|Disabled|Checkbox|PgmBasedHlthRskAdjFctr.IsDisabled|Boolean|
|Medicaid|Checkbox|PgmBasedHlthRskAdjFctr.ProgramType|Picklist|
|OriginallyDisabled|Checkbox|PgmBasedHlthRskAdjFctr.IsOriginallyDisabled|Boolean|
|CommunityFBDualAged|Number|PgmBasedHlthRskAdjFctr.CommunityFullBnftDualAged|Double|
|CommunityFBDualDisabled|Number|PgmBasedHlthRskAdjFctr.CmnyFullBnftDualDisabled|Double|
|CommunityNonDualAged|Number|PgmBasedHlthRskAdjFctr.CommunityNonDualAged|Double|
|CommunityNonDualDisabled|Number|PgmBasedHlthRskAdjFctr.CommunityNonDualDisabled|Double|
|CommunityPBDualAged|Number|PgmBasedHlthRskAdjFctr.CmnyPartialBenefitDualAged|Double|
|CommunityPBDualDisabled|Number|PgmBasedHlthRskAdjFctr.CmnyPartialBnftDualDsbl|Double|
|Community|Number|PgmBasedHlthRskAdjFctr.Community|Double|
|Institutional|Number|PgmBasedHlthRskAdjFctr.Institutional|Double|
|Gender|Picklist|PgmBasedHlthRskAdjFctr.Gender|Picklist|

