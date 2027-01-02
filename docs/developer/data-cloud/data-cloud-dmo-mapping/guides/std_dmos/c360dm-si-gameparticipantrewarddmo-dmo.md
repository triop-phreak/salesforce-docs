---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fc1ea8219e7a3e1c001e2ee2e01dfbdc484fff6aee4ca63dbf5e3ad63b09726
title: Game Participant Reward DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gameparticipantrewarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gameparticipantrewarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4643ac69f1454e46736f02cda0a0f57217d47090a631b8ff3ca90b1788aba8a6
products:
  - Data 360
---
# Game Participant Reward DMO

## Object Properties

**Object API Name:** `ssot__GameParticipantReward__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GameRewardId** has a FOREIGNKEY relationship with the [Game Reward DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamerewarddmo-dmo.md) `Id` field.
- **GameParticipantId** has a FOREIGNKEY relationship with the [Game Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gameparticipantdmo-dmo.md) `Id` field.
- **IssuedRewardId** has a FOREIGNKEY relationship with the [Loyalty Transaction Journal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.md) `Id` field.
- **SourceActivityId** has a FOREIGNKEY relationship with the [Loyalty Transaction Journal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytransactionjournaldmo-dmo.md) `Id` field.
- **SourceActivityId** has a FOREIGNKEY relationship with the [Game Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamedefinitiondmo-dmo.md) `Id` field.
- **IssuedRewardId** has a FOREIGNKEY relationship with the [Voucher DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDateTime](#expirationdatetime)
- [GameParticipantId](#gameparticipantid)
- [GameRewardId](#gamerewardid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuedRewardId](#issuedrewardid)
- [IssuedRewardObject](#issuedrewardobject)
- [KQ_GameParticipantId](#kq_gameparticipantid)
- [KQ_GameRewardId](#kq_gamerewardid)
- [KQ_Id](#kq_id)
- [KQ_IssuedRewardId](#kq_issuedrewardid)
- [KQ_SourceActivityId](#kq_sourceactivityid)
- [Name](#name)
- [SourceActivityId](#sourceactivityid)
- [SourceActivityObject](#sourceactivityobject)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the game expired for the participant.

### GameParticipantId

- **Field API Name:** `ssot__GameParticipantId__c`
- **Data Type:** TEXT
- **Description:** The associated record of the game participant.

### GameRewardId

- **Field API Name:** `ssot__GameRewardId__c`
- **Data Type:** TEXT
- **Description:** The game reward associated with the participant game definition.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GameParticipantReward record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuedRewardId

- **Field API Name:** `ssot__IssuedRewardId__c`
- **Data Type:** TEXT
- **Description:** The issued reward voucher/TJ associated with the participant game entry.

### IssuedRewardObject

- **Field API Name:** `ssot__IssuedRewardObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the issue reward field record.

### KQ_GameParticipantId

- **Field API Name:** `KQ_GameParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GameParticipantId

### KQ_GameRewardId

- **Field API Name:** `KQ_GameRewardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GameRewardId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuedRewardId

- **Field API Name:** `KQ_IssuedRewardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuedRewardId

### KQ_SourceActivityId

- **Field API Name:** `KQ_SourceActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceActivityId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the game that a participant has played.

### SourceActivityId

- **Field API Name:** `ssot__SourceActivityId__c`
- **Data Type:** TEXT
- **Description:** The activity because of which the participant was eligible to play the game.

### SourceActivityObject

- **Field API Name:** `ssot__SourceActivityObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the source activity field record.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the participant's participation in the game.
