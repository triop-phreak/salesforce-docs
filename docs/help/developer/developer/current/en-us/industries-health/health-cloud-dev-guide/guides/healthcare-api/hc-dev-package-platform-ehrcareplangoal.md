---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcabb9063baad2ed326b2758bac37137f9a3c4f098384b77eb780c443308ae3a
title: Field Mapping for EHRCarePlanGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-ehrcareplangoal.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplangoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de77b61d22d195d63243bf05bff703df4da7306671fae3524d3450d7bb235285
products:
  - Health
---

# Field Mapping for EHRCarePlanGoal

Fields in the EHRCarePlanGoal object on the Health Cloud managed package map to the fields in the GoalAssignment object in the platform. When you plan to migrate data from the EHRCarePlanGoal object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|CarePlan__c|Lookup(EHR Care Plan)|GoalAssignment.ParentRecordId|Lookup(Account,Care Plan,Goal Assignment,Care Plan Activity,Campaign)|
|Description__c|Long Text Area(32768)|GoalAssignment.Description|Long Text Area(32000)|
|Name|Auto Number|GoalAssignment.Name|Auto Number|
|IsRestricted__c|Checkbox|N/A|N/A|
|IsVisibleOnPatientCard__c|Formula (Checkbox)|N/A|N/A|
|Notes__c|Long Text Area(32768)|N/A|N/A|
|SourceSystem__c|Text(64)|GoalAssignment.SourceSystemName|Text(255)|
|SourceSystemModified__c|Date/Time|GoalAssignment.SourceSystemModifiedDateTime|Date/Time|
|Status__c|Text(255)|GoalAssignment.Status|Picklist|

