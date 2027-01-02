---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd26bbfdd629f82b77fc7362b8331d0c7862f1007c312a2e3b7ed893b1e5e7d4
title: Field Mapping for ProgramPatientAffiliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-programpatientaffiliation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-programpatientaffiliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb196c82e27dc259317433a8a659773d827be6acf3555ed150ca93d48aef5211
products:
  - Health
---

# Field Mapping for ProgramPatientAffiliation

Fields in the ProgramPatientAffiliation object on the Health Cloud managed package map to the fields in the CareProgramEnrollee object in the platform. When you plan to migrate data from the ProgramPatientAffiliation object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|EndDate__c|Date|N/A|N/A|
|IsActive__c|Checkbox|CareProgramEnrollee.IsActive|Boolean|
|Account__c|Lookup(Account)|CareProgramEnrollee.AccountId|Lookup(Account)|
|Program__c|Master-Detail(Program)|CareProgramEnrollee.CareProgramId|Lookup(CareProgram)|
|Provider__c|Lookup(Provider)|N/A|N/A|
|Recalculate__c|Checkbox|N/A|N/A|
|StartDate__c|Date|N/A|N/A|
|Status__c|Picklist|CareProgramEnrollee.Status|Picklist|

