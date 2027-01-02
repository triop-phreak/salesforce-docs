---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ef5bda323b81cdb29ccaf238c472f2d21dfa9721e2d1882a8588f71e16752a9
title: Field Mapping for CarePlanProblem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplanproblem.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplanproblem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739c2b695f97c15687abaeb2d9ad22e5d9c93bf553f8fecc216812a9e3f94509
products:
  - Health
---

# Field Mapping for CarePlanProblem

Fields in the CarePlanProblem object on the Health Cloud managed package map to the fields in the HealthCondition, CarePlanDetail, and CareBarrier objects in the platform. When you plan to migrate data from the CarePlanProblem object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Account__c|Lookup(Account)|HealthCondition.PatientId<br/>or<br/>CareBarrier.PatientId|Master-Detail(Account)|
|Category__c|Picklist|HealthCondition.Type<br/>or<br/>CareBarrier.CareBarrierTypeId|Picklist<br/>or<br/>Lookup(Care Barrier Type)|
|CarePlanTemplate__c|Lookup(CarePlanTemplate__c)|N/A|N/A|
|CarePlan__c|Lookup(Case)|CarePlanDetail.DetailType <br/>and<br/>CarePlanDetail.DetailRecordId|Picklist<br/>and<br/>Lookup(Care Plan,Account,Healthcare Provider,Healthcare Practitioner Facility,Care Registered Device,Health Condition,Care Barrier,Care Gap,Clinical Service Request)|
|Description__c|TextArea|HealthCondition.ProblemDescription<br/>or<br/>CareBarrier.Description|Long Text Area(32000)|
|Priority__c|Picklist|CarePlanDetail.ProblemPriority<br/>or<br/>CareBarrier.Priority|Picklist|
|SortOrder__c|Number|CarePlanDetail.SequenceNumber|Number(9, 0)|

