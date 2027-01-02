---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d09206736c038113d96113a18fcd958d13ca08eeb445d2aa0d193ea1cf88770
title: Loyalty Program Member Badge DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrammemberbadgedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberbadgedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d1922e42e8a66796a33954e6bed5edd3120ba4c0329a0d97229dbe7e2ad2c47
products:
  - Data 360
---
# Loyalty Program Member Badge DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramMemberBadge__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramBadgeId** has a FOREIGNKEY relationship with the [Loyalty Program Badge DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrambadgedmo-dmo.md) `Id` field.
- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramBadgeId](#kq_loyaltyprogrambadgeid)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [LoyaltyProgramBadgeId](#loyaltyprogrambadgeid)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [Name](#name)
- [ReasonText](#reasontext)
- [StartDate](#startdate)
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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramMemberBadge record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramBadgeId

- **Field API Name:** `KQ_LoyaltyProgramBadgeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramBadgeId

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### LoyaltyProgramBadgeId

- **Field API Name:** `ssot__LoyaltyProgramBadgeId__c`
- **Data Type:** TEXT
- **Description:** The name of the loyalty program badge that's associated with the loyalty member.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** The name of the loyalty program member that's associated with the loyalty badge.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Loylaty Program Member Badge.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason why the member badge was issued.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the member badge.
