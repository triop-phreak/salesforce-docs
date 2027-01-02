---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 374e1544a068819e03bd3f976e7cd52a9c5634809dac40b626beb3c7bfae63ba
title: Loyalty Pgm Group Member Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogramgroupmemberrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramgroupmemberrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff6213cbd7f74783fe072a35e884cfafeb81304f864b7982944d967c801733eb
products:
  - Data 360
---
# Loyalty Pgm Group Member Relationship DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramGroupMemberRelationship__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

**note:** In a non-default data space, this DMO's API name is `<prefix>_LoyaltyPgmGroupMemberRelationship__dlm`, where `<prefix>` is the data space prefix. The name is shortened so that it stays within the 40-character limit after the prefix is added.

## Relationships

- **RelatedLoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyProgramGroupMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [CanMemberRedeemFromGroup](#canmemberredeemfromgroup)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContributionCalculationType](#contributioncalculationtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramGroupMemberId](#kq_loyaltyprogramgroupmemberid)
- [KQ_RelatedLoyaltyProgramMemberId](#kq_relatedloyaltyprogrammemberid)
- [LoyaltyProgramGroupMemberId](#loyaltyprogramgroupmemberid)
- [MemberName](#membername)
- [MemberPointContributionPercent](#memberpointcontributionpercent)
- [MemberRole](#memberrole)
- [Name](#name)
- [RelatedLoyaltyProgramMemberId](#relatedloyaltyprogrammemberid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### CanMemberRedeemFromGroup

- **Field API Name:** `ssot__CanMemberRedeemFromGroup__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the can member redeem from group.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContributionCalculationType

- **Field API Name:** `ssot__ContributionCalculationType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the contribution calculation type.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramGroupMemberId

- **Field API Name:** `KQ_LoyaltyProgramGroupMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramGroupMemberId

### KQ_RelatedLoyaltyProgramMemberId

- **Field API Name:** `KQ_RelatedLoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedLoyaltyProgramMemberId

### LoyaltyProgramGroupMemberId

- **Field API Name:** `ssot__LoyaltyProgramGroupMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MemberName

- **Field API Name:** `ssot__MemberName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the member name.

### MemberPointContributionPercent

- **Field API Name:** `ssot__MemberPointContributionPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the member point contribution percent. Do not include currency symbols or commas.

### MemberRole

- **Field API Name:** `ssot__MemberRole__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the member role.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### RelatedLoyaltyProgramMemberId

- **Field API Name:** `ssot__RelatedLoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
