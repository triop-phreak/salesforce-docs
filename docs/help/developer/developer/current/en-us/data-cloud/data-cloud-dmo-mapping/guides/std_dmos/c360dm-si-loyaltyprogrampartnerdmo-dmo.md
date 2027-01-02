---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a2db05195bb4439a1f87d3113e81f5bb2574a6ba74a2371f10c4c9b7676f0e8
title: Loyalty Program Partner DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrampartnerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78f2c26783404c6b20bd213473156fd1689a0d3da5e639a79f63679a2da33ef
products:
  - Data 360
---
# Loyalty Program Partner DMO

Another organization that is integrated into the Loyalty Program offering point redemption or co-marketing product lines.

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramPartner__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartnerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LoyaltyProgramId** has a FOREIGNKEY relationship with the [Loyalty Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMemberLinkingAllowed](#ismemberlinkingallowed)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramId](#kq_loyaltyprogramid)
- [KQ_PartnerAccountId](#kq_partneraccountid)
- [KQ_PartyId](#kq_partyid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyPartnerCategoryId](#loyaltypartnercategoryid)
- [LoyaltyPartnerStatusId](#loyaltypartnerstatusid)
- [LoyaltyPartnerTypeId](#loyaltypartnertypeid)
- [LoyaltyProgramId](#loyaltyprogramid)
- [MemberLinkingEffEndDate](#memberlinkingeffenddate)
- [MemberLinkingEffStartDate](#memberlinkingeffstartdate)
- [PartnerAccountId](#partneraccountid)
- [PartnerIndustryId](#partnerindustryid)
- [PartnershipEndDate](#partnershipenddate)
- [PartnershipStartDate](#partnershipstartdate)
- [PartyId](#partyid)
- [RedemptionUnitCostAmount](#redemptionunitcostamount)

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramPartner record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMemberLinkingAllowed

- **Field API Name:** `ssot__IsMemberLinkingAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is member linking allowed (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramId

- **Field API Name:** `KQ_LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramId

### KQ_PartnerAccountId

- **Field API Name:** `KQ_PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartnerAccountId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyPartnerCategoryId

- **Field API Name:** `ssot__LoyaltyPartnerCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyPartnerStatusId

- **Field API Name:** `ssot__LoyaltyPartnerStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyPartnerTypeId

- **Field API Name:** `ssot__LoyaltyPartnerTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** A marketing strategy designed to encourage customers to continue to shop at or use the services of a business associated with the program.

### MemberLinkingEffEndDate

- **Field API Name:** `ssot__MemberLinkingEffEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the member linking eff end date.

### MemberLinkingEffStartDate

- **Field API Name:** `ssot__MemberLinkingEffStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the member linking eff start date.

### PartnerAccountId

- **Field API Name:** `ssot__PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Account of a partner to the Loyalty Program.

### PartnerIndustryId

- **Field API Name:** `ssot__PartnerIndustryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartnershipEndDate

- **Field API Name:** `ssot__PartnershipEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date when partnership participation in the loyalty program ended.

### PartnershipStartDate

- **Field API Name:** `ssot__PartnershipStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date when partnership participation in the loyalty program began.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RedemptionUnitCostAmount

- **Field API Name:** `RedemptionUnitCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The cost per point associated with the transactions of redemption partner.
