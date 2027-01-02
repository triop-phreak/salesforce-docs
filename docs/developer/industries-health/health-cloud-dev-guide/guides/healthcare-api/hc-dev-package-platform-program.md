---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1dd9e7d0fd865a13627f7d3b64e6565a6f4dfe828d812312f4ab35c49156a09
title: Field Mapping for Program
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-program.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-program.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faaa6fbd4eb77ab93ac32b8adaefe2836a2279f68da404ae04fc3449c1e4fdec
products:
  - Health
---

# Field Mapping for Program

Fields in the Program object on the Health Cloud managed package map to the fields in the CareProgram object in the platform. When you plan to migrate data from the Program object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|EndDate__c|Date|CareProgram.EndDate|Date|
|IsActive__c|Checkbox|CareProgram.Status|Picklist|
|Rate__c|Currency|N/A|N/A|
|ReportName__c|Text|N/A|N/A|
|StartDate__c|Date|CareProgram.StartDate|Date|
|Target__c|Number|N/A|N/A|
|TimeSpan__c|Picklist|N/A|N/A|
|UnitOfMeasure__c|Picklist|N/A|N/A|
|UserRoleField__c|Text|N/A|N/A|

