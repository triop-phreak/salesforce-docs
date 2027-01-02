---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f0c5775bfe472db43f58fff8ad438c0156d6cb1c02b03b104aa2a65d737619d
title: EhrVaccinationProtocol__c to Patient Immunization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrvaccinationprotocol__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrvaccinationprotocol__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 421645f3e554aa08834d567d4f047ce6106d8c4e6d2b2c3afe12b2f43d038d09
products:
  - Health
---

# EhrVaccinationProtocol__c to Patient Immunization

Fields in EhrVaccinationProtocol__c map to PatientImmunization in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Authority255__c`|The authority who published the protocol. Limit: 255 characters.|`Patient​Immunization​.Recommending​Authority`|N/A|
|`Authority__c`|The long text description of the authority who published the protocol. Limit: 255 characters.|Not supported|N/A|
|`Description__c`|The long text description of the protocol under which a vaccine is administered.|Not supported|N/A|
|`DoseReasonLabel__c`|The human-readable label that represents an explanation as to why an immunization event counts or doesn’t count against the protocol.|`Patient​Immunization​.Status​Reason​​CodeId`|N/A|
|`DoseStatusReasonCode__c`|The system-defined code that represents an explanation as to why an immunization event counts or doesn’t count against the protocol.|N/A|N/A|
|`DoseStatusReasonSystem__c`|The system that defines an explanation as to why an immunization event counts or doesn’t count against the protocol.|N/A|N/A|
|`DoseSequence__c`|The dose number within a series of doses.|`Patient​Immunization​.​Current​Dose`|N/A|
|`DoseStatusCode__c`|The system-defined code that indicates whether the immunization event counts or doesn’t count against the protocol.|Not supported|N/A|
|`DoseStatusLabel__c`|The human-readable label that indicates whether the immunization event counts or doesn’t count against the protocol.|N/A|N/A|
|`DoseStatusSystem__c`|The system that defines whether an immunization event counts or doesn’t count against the protocol.|N/A|N/A|
|`DoseTargetCode__c`|The system-defined code that represents the disease that the dose targets.|`Patient​Immunization​.Target​Disease​​CodeId`|N/A|
|`DoseTargetLabel__c`|The human-readable label that represents the disease that the dose targets.|N/A|N/A|
|`DoseTargetSystem__c`|The system that defines the disease that the dose targets.|N/A|N/A|
|`Immunization__c`|Information about an immunization event.|Not required|Vaccination protocol is part of the immunization record in the Clinical data model.|
|`IsRestricted__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisibleOnPatientCard__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Name`|The EHR vaccination protocol ID. Limit: 255 characters.|Not required|Vaccination protocol is part of the immunization record in the Clinical data model.|
|`Series__s`|The name of the vaccine series: a possible path to achieve presumed immunity against a disease, within the context of an authority.|`Patient​Immunization​.​Immunization​Recommendation`|N/A|
|`SeriesDoses__s`|The recommended number of doses for achieving immunity.|`Patient​Immunization​.Recommended​Doses`|N/A|
|`SourceSystem__c`|The external system of record.|`Patient​Immunization​.Source​System`|Vaccination protocol is part of the immunization record in the Clinical data model.|
|`SourceSystemId__c`|The ID of the record in the source system.|`Patient​Immunization​.Source​System​Identifier`|N/A|
|`SourceSystemModified__c`|The date and time when the record was last modified in the source system.|`Patient​Immunization​.Source​System​Modified`|N/A|

