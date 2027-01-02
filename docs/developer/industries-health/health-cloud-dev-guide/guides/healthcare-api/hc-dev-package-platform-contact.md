---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 159b827c6a8422205d49b3b3be3e189f26d1ef37e23b32a1da669ee1affe4adc
title: Field Mapping for Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-contact.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a3e62bd31cba6eb39705cc533bf9c262a81377d278945448fb81bfda41e8e6e
products:
  - Health
---

# Field Mapping for Contact

Fields in the Contact object on the Health Cloud managed package map to the fields in the Contact object in the platform. When you plan to migrate data from the Contact object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|IndividualId__c|Formula|N/A|N/A|
|DeceasedDate__c|Date|N/A|N/A|
|MedicalRecordNumber__c|Text|N/A|N/A|
|SourceSystemId__c|Text|N/A|N/A|
|StatusGroup__c|Picklist|N/A|N/A|
|SourceSystem__c|Text|N/A|N/A|
|TotalReferrals__c|Number|N/A|N/A|
|ConvertedReferrals__c|Number|N/A|N/A|
|ReferrerScore__c|Formula|N/A|N/A|
|Age__c|Formula|N/A|N/A|
|BirthDate__c|Formula|Contact.Birthdate|Date|
|ConditionStatus__c|Picklist|N/A|N/A|
|Monitored_at_Home__c|Picklist|N/A|N/A|

