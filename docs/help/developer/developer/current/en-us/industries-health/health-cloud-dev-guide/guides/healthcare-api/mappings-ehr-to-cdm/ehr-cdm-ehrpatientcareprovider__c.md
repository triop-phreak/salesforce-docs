---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8264aba85f122b3b174e273912dc7f6a48bda5611dece47471a97b5eb4343fd5
title: EhrPatientCareProvider__c to Contact​Contact​Relation__c​
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrpatientcareprovider__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrpatientcareprovider__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24476e53bf193e240bf9d4cafeb8754804f927a08415a568778e45504060c38d
products:
  - Health
---

# EhrPatientCareProvider__c to Contact​Contact​Relation__c​

Fields in EhrPatientCareProvider__c map to Contact​Contact​Relation__c​ in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Is​Restricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR patient care provider ID. Limit: 255 characters.|Not supported|N/A|
|`Organization​255​__c`|The organization on behalf of which the patient contact is acting, for which the patient contact is working, or that’s the custodian of the patient record. Limit: 255 characters.|`Healthcare​Provider`|This information is specified in the `Healthcare​Provider` record of the associated practitioner.|
|`Organization​__c`|The long text description of the organization on behalf of which the patient contact is acting, for which the patient contact is working, or that’s the custodian of the patient record.|`Healthcare​Provider`|This information is specified in the `Healthcare​Provider` record of the associated practitioner.|
|`Patient​__c`|The patient’s name.|`Contact​​Contact​​Relation​__c​​.Contact​__c`|N/A|
|`Practitioner​__c`|The practitioner’s name. Lookup to EhrPractitioner​\_\_c.|`Contact​​Contact​​Relation​__c​​.Related​Contact​__c`|N/A|
|`Practitioner​Name255​__c`|The practitioner’s name. Limit: 255 characters.|`Healthcare​Provider`|This information is specified in the `Healthcare​Provider` record of the associated practitioner.|
|`Practitioner​Name​__c`|The long text description of the practitioner’s name.|Not supported|N/A|
|`Source​System​__c`|The external system of record.|`​Account​.​Source​System`|The source system information is recorded on the parent patient record.|
|`Source​System​Id__c`|The ID of the record in the source system.|`​Account​.​Source​System​Identifier`|The source system information is recorded on the parent patient record.|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|`​​Account​.​Source​System​Modified`|The source system information is recorded on the parent patient record.|

