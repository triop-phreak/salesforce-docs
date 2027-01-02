---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee85dde5efed5edfab7bfc62522fac6c70bff03aa98b502511d76fb830de6d3
title: Asset Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ea4a034358f76ee43543d03961d6cc609a01320746075551167e232a19cfe79
products:
  - Data 360
---
# Asset Participant DMO

## Object Properties

**Object API Name:** `ssot__AssetParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FromDate](#fromdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantRole](#participantrole)
- [ToDate](#todate)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the asset that the person is a contact of.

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

### FromDate

- **Field API Name:** `ssot__FromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the from date.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetParticipant record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant (Account/Contact) associated with the asset.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the domain entity for Participant Id field.

### ParticipantRole

- **Field API Name:** `ssot__ParticipantRole__c`
- **Data Type:** TEXT
- **Description:** Reference to role the contact is plays. For example, after hours contact.

### ToDate

- **Field API Name:** `ssot__ToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the to date.
