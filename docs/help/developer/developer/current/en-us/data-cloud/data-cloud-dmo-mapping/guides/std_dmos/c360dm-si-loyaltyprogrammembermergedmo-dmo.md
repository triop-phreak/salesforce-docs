---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 920fb66f080ea2f4f854f4901aeeb0117fff950c79db9ce1f33e4f0d9565ee82
title: Loyalty Program Member Merge DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrammembermergedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammembermergedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c1c9776599289dae52b96cf36eb4a242952841e50885bf7c8c0f76aba816f03
products:
  - Data 360
---
# Loyalty Program Member Merge DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramMemberMerge__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SourceMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **TargetMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SourceMemberId](#kq_sourcememberid)
- [KQ_TargetMemberId](#kq_targetmemberid)
- [Name](#name)
- [ReasonText](#reasontext)
- [SourceMemberId](#sourcememberid)
- [Status](#status)
- [TargetMemberId](#targetmemberid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramMemberMerge record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SourceMemberId

- **Field API Name:** `KQ_SourceMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceMemberId

### KQ_TargetMemberId

- **Field API Name:** `KQ_TargetMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetMemberId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** User defined name of the member merge record.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for transferring the member data.

### SourceMemberId

- **Field API Name:** `ssot__SourceMemberId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program member whose points, tier, and benefits are merged with the target loyalty program member .

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the transfer of records.

### TargetMemberId

- **Field API Name:** `ssot__TargetMemberId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program member data that received the data from the source member.
