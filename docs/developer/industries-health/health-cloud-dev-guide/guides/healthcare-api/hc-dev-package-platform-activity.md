---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9686b684e18085002e67d8a5451d2d6fea701fd14c4a200be8536bb423eee085
title: Field Mapping for Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-activity.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-activity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d996905334bcd6bbece6957d38e069f899f39c002ac4c4959a7c2632c22e9cb1
products:
  - Health
---

# Field Mapping for Activity

Fields in the Activity object on the Health Cloud managed package map to the fields in the Task object in the platform. When you plan to migrate data from the Activity object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|CarePlanGoal__c|Lookup(CarePlanGoal__c)|Task.WhatId|Lookup (multi-domain)|
|CarePlanProblem__c|Lookup(CarePlanProblem__c)|Task.WhatId|Lookup (multi-domain)|
|CarePlanTemplate__c|Lookup(CarePlanTemplate__c)|Task.WhatId|Lookup (multi-domain)|
|Category__c|Picklist|N/A|N/A|
|TaskType__c|Picklist|Task.Type|Picklist|
|SortOrder__c|Number|Task.CareTask.SequenceNumber|Number(9, 0)|
|Age__c|Number|Age to be calculated based on the actual or expected date<br/>Task.CareTask.ActualEndDate and Task.CareTask.ActualStartDate<br/>Or<br/>Task.CareTask.ExpectedEndDate and Task.CareTask.ExpectedStartDate|Date/Time|
|Conditions_Status__c|Picklist|N/A|N/A|
|Contract_Tracing_Status__c|Picklist|N/A|N/A|
|Gender__c|Picklist|N/A|N/A|
|Monitored_at_Home__c|Picklist|N/A|N/A|
|Testing_Status__c|Picklist|N/A|N/A|

**note:** Create Action Plan records to group the task records.

