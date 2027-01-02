---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11e118efe797c1bc0cc6728cf93e86e31c305909dc8a4d814576c7732ccb3e36
title: Work Resource Absence DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-workresourceabsencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourceabsencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f7773ec0a6e66d6d9f6c6580303def8b8e5f33006db3634eb915ff1fdfe681a
products:
  - Data 360
---
# Work Resource Absence DMO

## Object Properties

**Object API Name:** `ssot__WorkResourceAbsence__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DistanceUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AbsenceIdentifier](#absenceidentifier)
- [AbsenceType](#absencetype)
- [AddressText](#addresstext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DistanceUnitOfMeasureId](#distanceunitofmeasureid)
- [DurationMinutes](#durationminutes)
- [EndDateTime](#enddatetime)
- [EstimatedTravelDistanceFromNumber](#estimatedtraveldistancefromnumber)
- [EstimatedTravelDistanceToNumber](#estimatedtraveldistancetonumber)
- [EstimatedTravelTimeFromMinutes](#estimatedtraveltimefromminutes)
- [EstimatedTravelTimeToMinutes](#estimatedtraveltimetominutes)
- [ExternalRecordId](#externalrecordid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsApproved](#isapproved)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DistanceUnitOfMeasureId](#kq_distanceunitofmeasureid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [StartDateTime](#startdatetime)
- [TravelTimeFromCalculationBasis](#traveltimefromcalculationbasis)
- [TravelTimeToCalculationBasis](#traveltimetocalculationbasis)
- [WorkResourceId](#workresourceid)

### AbsenceIdentifier

- **Field API Name:** `ssot__AbsenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Auto generated absence identifier.

### AbsenceType

- **Field API Name:** `ssot__AbsenceType__c`
- **Data Type:** TEXT
- **Description:** The type of absence for a work resource. For example, Vacation, Meeting, Training or Medical.

### AddressText

- **Field API Name:** `ssot__AddressText__c`
- **Data Type:** TEXT
- **Description:** Address of the place where resource is during absence.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the absence.

### DistanceUnitOfMeasureId

- **Field API Name:** `ssot__DistanceUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the distance attributes like Estimated Travel Distance From, Estimated Travel Distance To.

### DurationMinutes

- **Field API Name:** `ssot__DurationMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Duration of the absence in minutes.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End Date and Time of the absence.

### EstimatedTravelDistanceFromNumber

- **Field API Name:** `ssot__EstimatedTravelDistanceFromNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated travel distance from absense address to next work location.

### EstimatedTravelDistanceToNumber

- **Field API Name:** `ssot__EstimatedTravelDistanceToNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated travel distance to the absense address from current work location.

### EstimatedTravelTimeFromMinutes

- **Field API Name:** `ssot__EstimatedTravelTimeFromMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Estimated travel time from absense address to next work location.

### EstimatedTravelTimeToMinutes

- **Field API Name:** `ssot__EstimatedTravelTimeToMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Estimated travel time to the absense address from current work location.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** The corresponding record Id from an external data source system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this WorkResourceAbsence record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsApproved

- **Field API Name:** `ssot__IsApproved__c`
- **Data Type:** TEXT
- **Description:** Whether the absence is approved.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DistanceUnitOfMeasureId

- **Field API Name:** `KQ_DistanceUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DistanceUnitOfMeasureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start Date and Time of the absence.

### TravelTimeFromCalculationBasis

- **Field API Name:** `ssot__TravelTimeFromCalculationBasis__c`
- **Data Type:** TEXT
- **Description:** Basis on which the travel time from the absence address is calculated. For example, Aerial, Street Level Routing, Predictive.

### TravelTimeToCalculationBasis

- **Field API Name:** `ssot__TravelTimeToCalculationBasis__c`
- **Data Type:** TEXT
- **Description:** Basis on which the travel time to the absence address is calculated. For example, Aerial, Street Level Routing, Predictive.

### WorkResourceId

- **Field API Name:** `ssot__WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent work resource.
