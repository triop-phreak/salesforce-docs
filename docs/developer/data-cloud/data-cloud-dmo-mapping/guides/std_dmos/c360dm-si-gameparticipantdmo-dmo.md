---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c9c78d085ad700f940fed5aff87c60808432f08fc7368e88b0d4e32d4962fec
title: Game Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gameparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gameparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eaba4104ae03e249bb9957ceaa8b55f8116984bef13d35db021608b5a529171
products:
  - Data 360
---
# Game Participant DMO

## Object Properties

**Object API Name:** `ssot__GameParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GameDefinitionId** has a FOREIGNKEY relationship with the [Game Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamedefinitiondmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GameDefinitionId](#gamedefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GameDefinitionId](#kq_gamedefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)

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

### GameDefinitionId

- **Field API Name:** `ssot__GameDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The game that a participant has played.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GameParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GameDefinitionId

- **Field API Name:** `KQ_GameDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GameDefinitionId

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
- **Description:** The associated record of the participant who has played the game.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the participant field record.
