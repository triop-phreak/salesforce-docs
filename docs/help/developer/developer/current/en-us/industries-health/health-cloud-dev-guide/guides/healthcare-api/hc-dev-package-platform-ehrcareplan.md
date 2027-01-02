---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cba9e0b425b48788c098114b61d62883404085ce7c2a57561a4b79047494003d
title: Field Mapping for EHRCarePlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-ehrcareplan.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-ehrcareplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dafd2ac76be036d7ea58732a827c42fb5c7c299391b5e0274584a6297640073e
products:
  - Health
---

# Field Mapping for EHRCarePlan

Fields in the EHRCarePlan object on the Health Cloud managed package map to the fields in the CarePlan object in the platform. When you plan to migrate data from the EHRCarePlan object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Account__c|Lookup(Account)|CarePlan.ParticipantId|Lookup(Account,Contact)|
|Name|Auto Number|CarePlan.Name|Text(255)|
|IsRestricted__c|Checkbox|N/A|N/A|
|IsVisibleOnPatientCard__c|Formula (Checkbox)|N/A|N/A|
|Notes__c|Long Text Area(32768)|CarePlan.Description|Long Text Area(32000)|
|Patient__c|Lookup(EHR Patient)|CarePlan.ParticipantId|Lookup(Account,Contact)|
|PeriodEnd__c|Date/Time|CarePlan.EndDate|Date/Time|
|PeriodStart__c|Date/Time|CarePlan.StartDate|Date/Time|
|SourceSystem__c|Text(64)|N/A|N/A|
|SourceSystemId__c|Text(255) (External ID)|N/A|N/A|
|SourceSystemModified__c|Date/Time|N/A|N/A|
|Status__c|Text(255)|CarePlan.Status|Picklist|

