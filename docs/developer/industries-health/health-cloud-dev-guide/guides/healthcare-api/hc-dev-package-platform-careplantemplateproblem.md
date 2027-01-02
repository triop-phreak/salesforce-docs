---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02bf4cdc18f485120d929660f7e8c52c98ed44ae218055e63a684039843fa8b4
title: Field Mapping for CarePlanTemplateProblem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplantemplateproblem.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplateproblem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7932471d54e56e1769da9e7a7212df8ff1a3094d44781171354493bc029f3e10
products:
  - Health
---

# Field Mapping for CarePlanTemplateProblem

Fields in the CarePlanTemplateProblem object on the Health Cloud managed package map to the fields in the CarePlanTemplateProblem object in the platform. When you plan to migrate data from the CarePlanTemplateProblem object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active|Checkbox|CarePlanTemplateProblem.ProblemDefinition.IsActive|Checkbox|
|Category|Picklist|CarePlanTemplateProblem.ProblemDefinition.Category|Picklist|
|CarePlanTemplate|Lookup(CarePlanTemplate)|CarePlanTemplateProblem.CarePlanTemplateId|Master-Detail(Care Plan Template)|
|Description|TextArea|CarePlanTemplateProblem.ProblemDefinition.Description|Long Text Area(32000)|
|Priority|Picklist|CarePlanTemplateProblem.Priority|Picklist|
|SortOrder|Number|CarePlanTemplateProblem.SequenceNumber|Number(9, 0)|

