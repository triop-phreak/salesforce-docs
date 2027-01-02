---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bffb9545e7ddd1a5051bdf3baaf73f14c30db3ba5bf4a3c2ac011b44b0bc65b
title: Care Preauthorization DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carepreauthorizationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carepreauthorizationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aadc9e342cb6e02ac93f45c7687d150e6f64c3876e555e597d200f015c34b351
products:
  - Data 360
---
# Care Preauthorization DMO

## Object Properties

**Object API Name:** `ssot__CarePreauthorization__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PayerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MemberPlanId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MemberPlanId](#kq_memberplanid)
- [KQ_PayerId](#kq_payerid)
- [MemberPlanId](#memberplanid)
- [Name](#name)
- [NoteText](#notetext)
- [PayerId](#payerid)
- [PreauthNumber](#preauthnumber)
- [PreauthorizationExternalIdentifier](#preauthorizationexternalidentifier)
- [PreauthorizationStatus](#preauthorizationstatus)
- [ReferringPhysicianName](#referringphysicianname)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)
- [SourceSystemName](#sourcesystemname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date after which this preauthorization is no longer effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date after which this preauthorization is no longer effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePreauthorization record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MemberPlanId

- **Field API Name:** `KQ_MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberPlanId

### KQ_PayerId

- **Field API Name:** `KQ_PayerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayerId

### MemberPlanId

- **Field API Name:** `ssot__MemberPlanId__c`
- **Data Type:** TEXT
- **Description:** Represents details about the insurance coverage for a member or subscriber.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of this preauthorization.

### NoteText

- **Field API Name:** `ssot__NoteText__c`
- **Data Type:** TEXT
- **Description:** Notes about this preauthorization.

### PayerId

- **Field API Name:** `ssot__PayerId__c`
- **Data Type:** TEXT
- **Description:** The organization Account that pays for the member plan.

### PreauthNumber

- **Field API Name:** `ssot__PreauthNumber__c`
- **Data Type:** TEXT
- **Description:** An customer-facing identifier for the preauthorizaiton.

### PreauthorizationExternalIdentifier

- **Field API Name:** `ssot__PreauthorizationExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** An identifier provided by the insurance company for preauthorization of a service.

### PreauthorizationStatus

- **Field API Name:** `ssot__PreauthorizationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of this preauthorization record. The default the picklist values are.

### ReferringPhysicianName

- **Field API Name:** `ssot__ReferringPhysicianName__c`
- **Data Type:** TEXT
- **Description:** The name of the doctor who referred the member for this treatment.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which this preauthorization was last changed on its source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this preauthorization record was obtained from.
