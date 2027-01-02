---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df6c20a4cf374579e394bd423351ce0d95163ed9cd93ddacb063a0d8d4149191
title: Loyalty Member Tier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltymembertierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltymembertierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce3cd88123e0caf8dd3406aa57d77383afeaa6e6c89ca051ae3882992b22e36d
products:
  - Data 360
---
# Loyalty Member Tier DMO

The benefit tier within the program to which a member is assigned.

## Object Properties

**Object API Name:** `ssot__LoyaltyMemberTier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.


## Fields

- [AreBenefitsAssigned](#arebenefitsassigned)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [EnrollmentType](#enrollmenttype)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramMemberId](#kq_loyaltyprogrammemberid)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyMemberTierChangeTypeId](#loyaltymembertierchangetypeid)
- [LoyaltyProgramMemberId](#loyaltyprogrammemberid)
- [LoyaltyTierId](#loyaltytierid)
- [Name](#name)
- [Status](#status)
- [TierChangeReasonText](#tierchangereasontext)
- [TierExpirationDate](#tierexpirationdate)
- [TierMemberIdentifier](#tiermemberidentifier)

### AreBenefitsAssigned

- **Field API Name:** `AreBenefitsAssigned__c`
- **Data Type:** BOOLEAN
- **Description:** This wil be used to track whether the Benefits are already assigned for this Member Tier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATETIME
- **Description:** When the member joined the loyalty tier.

### EnrollmentType

- **Field API Name:** `ssot__EnrollmentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the enrollment type.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyMemberTier record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramMemberId

- **Field API Name:** `KQ_LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramMemberId

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyMemberTierChangeTypeId

- **Field API Name:** `ssot__LoyaltyMemberTierChangeTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramMemberId

- **Field API Name:** `ssot__LoyaltyProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** A person who has joined a Loyalty Program.

### LoyaltyTierId

- **Field API Name:** `ssot__LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Levels of a Loyalty Program where member benefits increase at higher levels of the hierarchy.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Member Tier.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### TierChangeReasonText

- **Field API Name:** `ssot__TierChangeReasonText__c`
- **Data Type:** TEXT
- **Description:** explanation of tier change.

### TierExpirationDate

- **Field API Name:** `ssot__TierExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** When the member's eligibility for the loyalty tier expires.

### TierMemberIdentifier

- **Field API Name:** `ssot__TierMemberIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tier member identifier.
