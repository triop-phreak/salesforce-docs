---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d8d767b0e22c758732f26459023902bdf430d3cc126347012beca9cc15f3d9c
title: Game Reward DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-gamerewarddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamerewarddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e2b15fafee570fbcec8e351ec27f27bfeaf4ad6edaf9502afbde8fa5d9275cf
products:
  - Data 360
---
# Game Reward DMO

## Object Properties

**Object API Name:** `ssot__GameReward__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GameDefinitionId** has a FOREIGNKEY relationship with the [Game Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamedefinitiondmo-dmo.md) `Id` field.
- **RewardDefinitionId** has a FOREIGNKEY relationship with the [Voucher Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdefinitiondmo-dmo.md) `Id` field.
- **RewardDefinitionId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ColorText](#colortext)
- [CurrentRewardCount](#currentrewardcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GameDefinitionId](#gamedefinitionid)
- [Id](#id)
- [ImageUrl](#imageurl)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GameDefinitionId](#kq_gamedefinitionid)
- [KQ_Id](#kq_id)
- [KQ_RewardDefinitionId](#kq_rewarddefinitionid)
- [MaximumRewardCount](#maximumrewardcount)
- [Name](#name)
- [RewardDefinitionId](#rewarddefinitionid)
- [RewardDefinitionObject](#rewarddefinitionobject)
- [RewardType](#rewardtype)
- [RewardValueNumber](#rewardvaluenumber)
- [WinProbabilityNumber](#winprobabilitynumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ColorText

- **Field API Name:** `ssot__ColorText__c`
- **Data Type:** TEXT
- **Description:** The color of the segment in the Spin the Wheel board that the represents the game reward.

### CurrentRewardCount

- **Field API Name:** `ssot__CurrentRewardCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the reward was provided to game participants until the current date.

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
- **Description:** The description of the game reward.

### GameDefinitionId

- **Field API Name:** `ssot__GameDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The parent Game Definition record associated with rewards.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GameReward record. Maximum size is 15 characters.

### ImageUrl

- **Field API Name:** `ssot__ImageUrl__c`
- **Data Type:** TEXT
- **Description:** The image URL of the segment in the Spin the Wheel board that the represents the game reward.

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

### KQ_RewardDefinitionId

- **Field API Name:** `KQ_RewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RewardDefinitionId

### MaximumRewardCount

- **Field API Name:** `ssot__MaximumRewardCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of times the reward can be provided to game participants.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the game reward.

### RewardDefinitionId

- **Field API Name:** `ssot__RewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The voucher definition associated with the game reward or associated currency.

### RewardDefinitionObject

- **Field API Name:** `ssot__RewardDefinitionObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the reward definition record.

### RewardType

- **Field API Name:** `ssot__RewardType__c`
- **Data Type:** TEXT
- **Description:** The type of reward offered by the game. For example, Voucher, Loyalty Points, Raffle.

### RewardValueNumber

- **Field API Name:** `ssot__RewardValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value of the currency or voucher that's issued to participants as game reward.

### WinProbabilityNumber

- **Field API Name:** `ssot__WinProbabilityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The probability of the reward being provided to a participant.
