---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c93a1869d1d681a94ac4a9570b0e5bc3ebd443204dd98cc3bd8a75be9d760f68
title: EhrImmunization​__c to PatientImmunization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-ehr-to-cdm/ehr-cdm-ehrimmunization__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/ehr-cdm-ehrimmunization__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d54634bf637e159ed30d6f86cd07f8814d7eb90b18210b7ac66e5fca9640ab6
products:
  - Health
---

# EhrImmunization​\_\_c to PatientImmunization

Fields in EhrImmunization​\_\_c map to PatientImmunization in the Clinical data model.

## Mapping

|Field|Details|Clinical Data Model Field|Notes|
|-----|-------|-------------------------|-----|
|`Account​__c`|The person account that represents the patient in Lightning Platform|`Patient​Immunization​.PatientId`|N/A|
|`Date​Administered​__c`|The date when a vaccine was administered or was to be administered.|`Patient​Immunization​.Vaccination​Date`|Date in DateTime format.|
|`Date​Administered​__c`|The date when a vaccine was administered or was to be administered.|`Patient​Immunization​.Vaccination​Period`|Date as a string.|
|`Dose​Quantity​__c`|The quantity of vaccine product that was administered.|`Patient​Immunization​.​Dose`|`Dose​Quantity​__c` and `Dose​Quantity​Value​__c` are duplicare fields in `Ehr​Immunization​__c`|
|`Dose​Quantity​Units​__c`|The unit of measurement in the quantity of vaccine product that was administered.|`Patient​Immunization​.​Dose​UnitId`|N/A|
|`Dose​Quantity​Value​__c`|The quantity of vaccine product that was administered.|`Patient​Immunization​.​Dose`|`Dose​Quantity​__c` and `Dose​Quantity​Value​__c` are duplicare fields in `Ehr​Immunization​__c`|
|`Expiration​Date​__c`|The date when a vaccine batch expires.|`Patient​Immunization​.Expiration​Date`|N/A|
|`IsRestricted​__c`|Indicates whether or not this field has restricted visibility based on sharing rules.|Not supported|N/A|
|`IsVisible​OnPatient​Card​__c`|Indicates whether or not this field appears on the patient card.|Not supported|N/A|
|`Location​City​__c`|The city where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Country​__c`|The country where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`LocationId​__c`|An external identifier for the service delivery location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Lline1​__c`|The first line of the address where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Lline2​__c`|The second line of the address where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Name​__c`|The name of the location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Postal​Code​__c`|The postal code in the address where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​StartDate​__c`|The first date when the vaccination location is valid.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​State​__c`|The state where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Telecom​__c`|A contact detail for the location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Text​__c`|The complete address of the location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Type​__c`|A type of location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Location​Use​__c`|Details such as home or office related to the location where the vaccine was administered.|`Patient​Immunization​.FacilityId`|Location for an immunization is specified in the Clinical data model as a reference to a HealthcareFacility record.|
|`Lot​Number​__c`|The lot number of the vaccine product that was administered.|`Patient​Immunization​.Lot​Number`|N/A|
|`Name`|The name of the vaccine product that was administered. Limit: 255 characters.|`Identifier`|The identifier information for an immunization is represented as `Identifier` records that reference the Patient​Immunization record using their `Identifier​.Parent​RecordId` field​.|
|`Patient​__c`|The patient who received or was to receive the vaccine. Lookup to EhrPatient​\_\_c.|`Patient​Immunization​.PatientId`|N/A|
|`Performer​__c`|The clinician who administered the vaccine. Lookup to EhrPractitioner​\_\_c.|`​Care​Performer`|The performer information for an immunization is represented as ​`Care​Performer` records that reference the `Patient​Immunization` record using their ​`Care​Performer​.Parent​RecordId` field​.|
|`Performer​Name255​__c`|The clinician who administered the vaccine. Limit: 255 characters.|`​Care​Performer`|The performer information for an immunization is represented as ​`Care​Performer` records that reference the `Patient​Immunization` record using their ​`Care​Performer​.Parent​RecordId` field​.|
|`Performer​Name​__c`|The long text description of the name of the clinician who administered the vaccine.|`​Care​Performer`|The performer information for an immunization is represented as ​`Care​Performer` records that reference the `Patient​Immunization` record using their ​`Care​Performer​.Parent​RecordId` field​.|
|`Reason​Code​__c`|The system-defined code that represents the reason why a vaccination was administered.|`Patient​Immunization​.Reason​CodeId`|This code value is specified as a reference to a code set bundle record.|
|`Reason​Label​__c`|The human-readable label that represents the reason why a vaccination was administered.|`Patient​Immunization​.Reason​CodeId`|This code value is specified as a reference to a code set bundle record.|
|`Reason​System​__c`|The system that defines the reason why a vaccination was administered.|`Patient​Immunization​.Reason​CodeId`|This code value is specified as a reference to a code set bundle record.|
|`Refusal​Label​__c`|The human-readable label that indicates that the vaccine wasn’t administered.|Not supported|N/A|
|`Refusal​Reason​Code​__c`|The system-defined code that represents the reason why a vaccine wasn’t administrated.|`Patient​Immunization​.Status​Reason​​CodeId`|Refusal reason is a subset of status reason, since refused is a status.|
|`Refusal​Reason​Label​__c`|The human-readable label that represents the reason why a vaccine wasn’t administrated.|`Patient​Immunization​.Status​Reason​​CodeId`|Refusal reason is a subset of status reason, since refused is a status.|
|`Refusal​Reason​System​__c`|The system that defines the reason why a vaccine wasn’t administrated.|`Patient​Immunization​.Status​Reason​​CodeId`|Refusal reason is a subset of status reason, since refused is a status.|
|`Refused​Indicator​__c`|Whether the vaccine was refused (`true`) or not (`false`). The default checkbox value is deselected.|Not supported|The clinical data model has no dedicated field to indicate whether a vaccine was refused or not. But the status field can be used to indicate if a vaccine was refused, among the other possible statuses.|
|`Requestor​__c`|The clinician who ordered the vaccine. Lookup to EhrPractitioner​\_\_c.|`Care​Performer`|Use the `Care​Performer` object to connect the immunization record with the person who requested the immunnization. Specify Requestor as the role type in the `Care​Performer` record.|
|`Requestor​Name255​__c`|The clinician who ordered the vaccine. Limit: 255 characters.|`Care​Performer`|Use the `Care​Performer` object to connect the immunization record with the person who requested the immunnization. Specify Requestor as the role type in the `Care​Performer` record.|
|`Requestor​Name​__c`|The long text description of the name of the clinician who ordered the vaccine.|`Care​Performer`|Use the `Care​Performer` object to connect the immunization record with the person who requested the immunnization. Specify Requestor as the role type in the `Care​Performer` record.|
|`Route​Code​__c`|The system-defined code that represents the path through which the vaccine is taken into the body.|`Patient​Immunization​.RouteId`|This code value is specified as a reference to a code set bundle record.|
|`Route​Label​__c`|The human-readable label that represents the path through which the vaccine is taken into the body.|`Patient​Immunization​.RouteId`|This code value is specified as a reference to a code set bundle record.|
|`Route​System​__c`|The system that defines the path through which the vaccine is taken into the body.|`Patient​Immunization​.RouteId`|This code value is specified as a reference to a code set bundle record.|
|`Self​Reported​__c`|Whether the vaccine is self-reported (`true`) or not (`false`). The default checkbox value is deselected.|Not supported|N/A|
|`Site​Code​__c`|The system-defined code that represents the body site where the vaccine was administered.|`Patient​Immunization​.SiteId`|This code value is specified as a reference to a code set bundle record.|
|`Site​Label​__c`|The human-readable label that represents the body site where the vaccine was administered.|`Patient​Immunization​.SiteId`|This code value is specified as a reference to a code set bundle record.|
|`Site​System​__c`|The system that defines the body site where the vaccine was administered.|`Patient​Immunization​.SiteId`|This code value is specified as a reference to a code set bundle record.|
|`Source​System​__c`|The external system of record.|`Patient​Immunization​.Source​System`|N/A|
|`Source​SystemId​__c`|The ID of the record in the source system.|`Patient​Immunization​.Source​System​Identifier`|N/A|
|`Source​System​Modified​__c`|The date and time when the record was last modified in the source system.|`Patient​Immunization​.Source​System​Modified`|N/A|
|`Vaccine​Type​Code​__c`|The system-defined code that represents the type of vaccine that was administered or was to be administered.|`Patient​Immunization​.Vaccine​CodeId`|This code value is specified as a reference to a code set bundle record.|
|`Vaccine​Type​Label​__c`|The human-readable label that represents the type of vaccine that was administered or was to be administered.|`Patient​Immunization​.Vaccine​CodeId`|This code value is specified as a reference to a code set bundle record.|
|`Vaccine​Type​System​__c`|The system that defines the type of vaccine that was administered or was to be administered.|`Patient​Immunization​.Vaccine​CodeId`|This code value is specified as a reference to a code set bundle record.|

