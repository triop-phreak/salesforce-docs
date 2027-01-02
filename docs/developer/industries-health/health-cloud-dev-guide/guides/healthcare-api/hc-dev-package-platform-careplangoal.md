---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 968815a404578886ebe232809863258543a03388c29c1fe69eac9790d717b69c
title: Field Mapping for CarePlanGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplangoal.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplangoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5b2abe9ae30cb1c4b97a2df0eb359d7c408492a8c94f1f1abea923d1d8a96f
products:
  - Health
---

# Field Mapping for CarePlanGoal

Fields in the CarePlanGoal object on the Health Cloud managed package map to the fields in the GoalAssignment object in the platform. When you plan to migrate data from the CarePlanGoal object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|ActivityDate__c|Date|GoalAssignment.TargetCompletionDate|Date|
|Category__c|Picklist|As per FHIR, this field is represented as GoalAssignment.Category but this is currently not supported in Health Cloud.|N/A|
|CarePlanProblem__c|Lookup(CarePlanProblem__c)|GoalAssignmentDetail.DetailRecordId|Lookup (Care Observation,Health Condition,Medication Request,Medication Statement,Clinical Service Request,Care Barrier,Care Gap)|
|CarePlanTemplate__c|Lookup(CarePlanTemplate__c)|Not supported. Care Plan Template reference is available at the care plan level.|N/A|
|CarePlan__c|Lookup(Case)|GoalAssignment.ParentRecordId|Lookup(Account,Care Plan,Goal Assignment,Care Plan Activity,Campaign)|
|Description__c|LongTextArea|GoalAssignment.Description|Long Text Area(32000)|
|Priority__c|Picklist|GoalAssignment.Priority|Picklist|
|Progress__c|Percent|GoalAssignment.CompletionPercentage|Percent(3, 2)|
|SortOrder__c|Number|GoalAssignment.SortOrder|Number(18, 0)|

