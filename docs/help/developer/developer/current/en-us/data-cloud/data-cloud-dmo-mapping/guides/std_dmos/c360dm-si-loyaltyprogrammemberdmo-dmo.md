---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1c1f17bc27be7c159cbc00f9a525707b95474f32a096de52668c6cac91d2b84
title: Loyalty Program Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrammemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f60775cabed45892bd9876909b90bb10caf018a90ec8c36a5c3c3eaf122a86e
products:
  - Data 360
---
# Loyalty Program Member DMO

A person who has joined a Loyalty Program

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramMember__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ReferredByPartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LoyaltyProgramId** has a FOREIGNKEY relationship with the [Loyalty Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.md) `Id` field.
- **GroupRequestedById** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **ReferredByMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.
- **RelatedCorporateProgramMemberId** has a FOREIGNKEY relationship with the [Loyalty Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrammemberdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [CanReceivePartnerPromotions](#canreceivepartnerpromotions)
- [CanReceivePromotions](#canreceivepromotions)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentChannelId](#enrollmentchannelid)
- [EnrollmentDate](#enrollmentdate)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [GroupName](#groupname)
- [GroupRequestedById](#grouprequestedbyid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEligibleForTierAssessment](#iseligiblefortierassessment)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_GroupRequestedById](#kq_grouprequestedbyid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramId](#kq_loyaltyprogramid)
- [KQ_PartyId](#kq_partyid)
- [KQ_ReferredByMemberId](#kq_referredbymemberid)
- [KQ_ReferredByPartyId](#kq_referredbypartyid)
- [KQ_RelatedCorporateProgramMemberId](#kq_relatedcorporateprogrammemberid)
- [LastActivityDate](#lastactivitydate)
- [LastModifiedDate](#lastmodifieddate)
- [LastRenewalDate](#lastrenewaldate)
- [LoyaltyMemberTypeId](#loyaltymembertypeid)
- [LoyaltyProgramId](#loyaltyprogramid)
- [LoyaltyProgramMemberStatusId](#loyaltyprogrammemberstatusid)
- [LoyaltyStatementDeliveryTypeId](#loyaltystatementdeliverytypeid)
- [MembershipExpirationDate](#membershipexpirationdate)
- [MembershipNumber](#membershipnumber)
- [Name](#name)
- [PartyId](#partyid)
- [ReferralCodeText](#referralcodetext)
- [ReferredByMemberId](#referredbymemberid)
- [ReferredByPartyId](#referredbypartyid)
- [RelatedCorporateProgramMemberId](#relatedcorporateprogrammemberid)
- [StatementFrequencyTimeUOM](#statementfrequencytimeuom)
- [StatementLastGeneratedDate](#statementlastgenerateddate)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** An individual who has a role specific to an Account. For loyalty program members who participate in a B2B context, as employees of a company, the LoyaltyProgramMember is related to AccountContact rather than Account.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** For B2B program members, the Account of the company which employs the member.

### CanReceivePartnerPromotions

- **Field API Name:** `ssot__CanReceivePartnerPromotions__c`
- **Data Type:** TEXT
- **Description:** True if the member has opted-in to receive promotions from partners.

### CanReceivePromotions

- **Field API Name:** `ssot__CanReceivePromotions__c`
- **Data Type:** TEXT
- **Description:** True if the member has opted-in to receive promotions.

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

### EnrollmentChannelId

- **Field API Name:** `ssot__EnrollmentChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrollmentDate

- **Field API Name:** `ssot__EnrollmentDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the enrollment date.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GroupName

- **Field API Name:** `ssot__GroupName__c`
- **Data Type:** TEXT
- **Description:** Name of the group that the memeber is a part of.

### GroupRequestedById

- **Field API Name:** `ssot__GroupRequestedById__c`
- **Data Type:** TEXT
- **Description:** The Individual or Corporate type loyalty program member who has created the group or requested for the group to be created.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramMember record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEligibleForTierAssessment

- **Field API Name:** `ssot__IsEligibleForTierAssessment__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member is eligible for a tier upgrade.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_GroupRequestedById

- **Field API Name:** `KQ_GroupRequestedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GroupRequestedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramId

- **Field API Name:** `KQ_LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_ReferredByMemberId

- **Field API Name:** `KQ_ReferredByMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferredByMemberId

### KQ_ReferredByPartyId

- **Field API Name:** `KQ_ReferredByPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferredByPartyId

### KQ_RelatedCorporateProgramMemberId

- **Field API Name:** `KQ_RelatedCorporateProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCorporateProgramMemberId

### LastActivityDate

- **Field API Name:** `ssot__LastActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the member last used or accued value in the program.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LastRenewalDate

- **Field API Name:** `ssot__LastRenewalDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the member last extended their membership in the program.

### LoyaltyMemberTypeId

- **Field API Name:** `ssot__LoyaltyMemberTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** A marketing strategy designed to encourage customers to continue to shop at or use the services of a business associated with the program.

### LoyaltyProgramMemberStatusId

- **Field API Name:** `ssot__LoyaltyProgramMemberStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyStatementDeliveryTypeId

- **Field API Name:** `ssot__LoyaltyStatementDeliveryTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MembershipExpirationDate

- **Field API Name:** `ssot__MembershipExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the membership expiration date.

### MembershipNumber

- **Field API Name:** `ssot__MembershipNumber__c`
- **Data Type:** TEXT
- **Description:** an alphanumeric ID visible to Loyalty Program members.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Program Member.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A global ID for the person who belongs to the loyalty program.

### ReferralCodeText

- **Field API Name:** `ssot__ReferralCodeText__c`
- **Data Type:** TEXT
- **Description:** The autogenerated referral code of the loyalty program member.

### ReferredByMemberId

- **Field API Name:** `ssot__ReferredByMemberId__c`
- **Data Type:** TEXT
- **Description:** Member Id for a person who referred the member to the loyalty program.

### ReferredByPartyId

- **Field API Name:** `ssot__ReferredByPartyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedCorporateProgramMemberId

- **Field API Name:** `ssot__RelatedCorporateProgramMemberId__c`
- **Data Type:** TEXT
- **Description:** Another membership in the same program which the individual has via a corporate membrership.

### StatementFrequencyTimeUOM

- **Field API Name:** `ssot__StatementFrequencyTimeUOM__c`
- **Data Type:** TEXT
- **Description:** How often the member has elected to receive program statements, for example monthly or yearly.

### StatementLastGeneratedDate

- **Field API Name:** `ssot__StatementLastGeneratedDate__c`
- **Data Type:** DATETIME
- **Description:** When the member was last sent a program statement.
