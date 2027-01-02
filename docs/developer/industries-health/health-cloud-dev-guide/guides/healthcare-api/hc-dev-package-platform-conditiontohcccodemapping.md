---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a39f642496c280b5692f46559015ededce8b89845690adc45020e6abc1c0a1
title: Field Mapping for ConditionToHCCCodeMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-conditiontohcccodemapping.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-conditiontohcccodemapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f882d5cb9794cbf1bb97a89e0f2523f0e96d4facf6e454f9bfa33b4cf6c8dfa
products:
  - Health
---

# Field Mapping for ConditionToHCCCodeMapping

Fields in the ConditionToHCCCodeMapping object on the Health Cloud managed package map to the fields in the HierCondHlthCodeMapping object in the platform. When you plan to migrate data from the ConditionToHCCCodeMapping object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active__c|boolean|HierCondHlthCodeMapping.IsActive|boolean|
|ConditionCode__c|string|HierCondHlthCodeMapping.ConditionCodeId|string|
|HCCCode__c|string|HierCondHlthCodeMapping.HierarchicalCondCategoryCodeId|reference|
|ValidThrough__c|double|HierCondHlthCodeMapping.EffectiveStartYear|int|
|ValidFrom__c|double|HierCondHlthCodeMapping.EffectiveEndYear|int|
|YearConditionCodeHCCCode__c|string|N/A|N/A|

