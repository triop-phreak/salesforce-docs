---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d4cad93fa39fe749168a03ae8b7d42f027a14e8efe150e3fe43bb56aa324156
title: Presentation Party Access DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationpartyaccessdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpartyaccessdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e36c36ecf16a217536f696083822a52b1c1964e34db2620e74fc45d700fbab4
products:
  - Data 360
---
# Presentation Party Access DMO

## Object Properties

**Object API Name:** `ssot__PresentationPartyAccess__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [AccessRole](#accessrole)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)
- [PresentationId](#presentationid)

### AccessRole

- **Field API Name:** `ssot__AccessRole__c`
- **Data Type:** TEXT
- **Description:** The role of the party(Account.) in relation to the presentation, such as Viewer, Author, Approver, defining their level of access and permissions.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when access to the presentation expires.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when access to the presentation begins.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationPartyAccess record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the presentation party access record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A reference to both, the Account and XXX object, identifying the party with whom this record is shared, granting access to the presentation associated with this record.

### PresentationId

- **Field API Name:** `ssot__PresentationId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reference to the presentation.
