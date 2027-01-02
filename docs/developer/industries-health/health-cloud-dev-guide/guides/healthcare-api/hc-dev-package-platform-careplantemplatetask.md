---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91004cb41647d919af49cdc96ca123461447b36ea65e2046823b39ccd1a77012
title: Field Mapping for CarePlanTemplateTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplantemplatetask.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplatetask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6f78ec71fdfd9481e395be0002fd5f0f84e4301df298cd4beb3b66e8dca4342
products:
  - Health
---

# Field Mapping for CarePlanTemplateTask

Fields in the CarePlanTemplateTask object on the Health Cloud managed package map to the fields in the ActionPlanTemplate and ActionPlanTemplateAssignment objects in the platform. When you plan to migrate data from the CarePlanTemplateTask object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active__c|Checkbox|N/A|N/A|
|AssignedTo__c|Picklist|N/A|N/A|
|Category__c|Picklist|N/A|N/A|
|CarePlanTemplateGoal__c|Lookup(CarePlanTemplateGoal__c)|ActionPlanTemplateAssignment.AssociatedObjectId|Lookup(Care Program,Care Plan Template,Goal Definition,Benefit,Problem Definition,Program)|
|Description__c|LongTextArea|N/A|N/A|
|Offset__c|Number|N/A|N/A|
|Priority__c|Picklist|N/A|N/A|
|SortOrder__c|Number|ActionPlanTemplate.ActionPlanTemplateItem.DisplayOrder|Integer|
|CarePlanTemplateProblem__c|Lookup(CarePlanTemplateProblem__c)|ActionPlanTemplateAssignment.AssociatedObjectId|Lookup(Care Program,Care Plan Template,Goal Definition,Benefit,Problem Definition,Program)|
|CarePlanTemplate__c|Lookup(CarePlanTemplate__c)|ActionPlanTemplateAssignment.AssociatedObjectId|Lookup(Care Program,Care Plan Template,Goal Definition,Benefit,Problem Definition,Program)|
|Status__c|Picklist|N/A|N/A|
|Subject__c|Text|N/A|N/A|
|Type__c|Picklist|N/A|N/A|

