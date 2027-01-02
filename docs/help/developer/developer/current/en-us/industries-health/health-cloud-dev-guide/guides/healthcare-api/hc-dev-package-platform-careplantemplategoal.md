---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc73794ac5372304702e370cf1cad69cc4556f7848f8851e1f139fe592b68a0a
title: Field Mapping for CarePlanTemplateGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplantemplategoal.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplategoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39574a95dee9f55c18df1441c58273b1ee3beacf4f6770e61e2933e20288e422
products:
  - Health
---

# Field Mapping for CarePlanTemplateGoal

Fields in the CarePlanTemplateGoal object on the Health Cloud managed package map to the fields in the CarePlanTemplateGoal object in the platform. When you plan to migrate data from the CarePlanTemplateGoal object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active|Checkbox|CarePlanTemplateGoal.GoalDefinitionId.Status|Picklist|
|Category|Picklist|CarePlanTemplateGoal.GoalDefinitionId.Category|Picklist|
|Description|Text|CarePlanTemplateGoal.GoalDefinitionId.Description|Long Text Area(32000)|
|Priority|Picklist|CarePlanTemplateGoal.Priority|Picklist|
|SortOrder|Number|N/A|N/A|
|CarePlanTemplate|Lookup(CarePlanTemplate)|CarePlanTemplateGoal.GoalDefinitionId|Lookup(Goal Definition)|
|CarePlanTemplateProblem|Lookup(CarePlanTemplateProblem)|N/A<br/>Note: The Problem Goal Definition object links Problem Definition and Goal Definition. Problem Definition is associated with Care Plan Template and related records.|N/A|

