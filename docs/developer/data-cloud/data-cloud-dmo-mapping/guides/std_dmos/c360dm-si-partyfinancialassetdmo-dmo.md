---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 564c2986bcabc35277164bcf930851872f2f1acb281ab628c130342150aed957
title: Party Financial Asset DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyfinancialassetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 009202098a50e7bba28b34b21c7b57c8d43a9f9999853760bdc14b718d94c3c6
products:
  - Data 360
---
# Party Financial Asset DMO

## Object Properties

**Object API Name:** `ssot__PartyFinancialAsset__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ApprovedRecordId** has a FOREIGNKEY relationship with the [Party Financial Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.md) `Id` field.
- **VerifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApprovedRecordId](#approvedrecordid)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeclarationDateTime](#declarationdatetime)
- [Description](#description)
- [EndDate](#enddate)
- [FinancialAssetType](#financialassettype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApprovedRecordId](#kq_approvedrecordid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PartyId](#kq_partyid)
- [KQ_VerifiedById](#kq_verifiedbyid)
- [MarketValue](#marketvalue)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [OwnershipEndDateTime](#ownershipenddatetime)
- [OwnershipPercent](#ownershippercent)
- [OwnershipStartDateTime](#ownershipstartdatetime)
- [PartyFinancialAssetStatus](#partyfinancialassetstatus)
- [PartyId](#partyid)
- [StartDate](#startdate)
- [ValuationDate](#valuationdate)
- [VerifiedById](#verifiedbyid)

### ApprovedRecordId

- **Field API Name:** `ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** The approved financial asset record that this record proposes a change to. The system populates this field when an applicant submits a change to an existing approved asset.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset owned by the party.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeclarationDateTime

- **Field API Name:** `ssot__DeclarationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the asset is declared.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Party Financial Asset.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### FinancialAssetType

- **Field API Name:** `ssot__FinancialAssetType__c`
- **Data Type:** TEXT
- **Description:** Reference to types of Financial Assets. For example, Gold, Cash, Real Estate.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyFinancialAsset record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApprovedRecordId

- **Field API Name:** `KQ_ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_VerifiedById

- **Field API Name:** `KQ_VerifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VerifiedById

### MarketValue

- **Field API Name:** `ssot__MarketValue__c`
- **Data Type:** DOUBLE
- **Description:** Market Value of the asset.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Party Financial Asset.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### OwnershipEndDateTime

- **Field API Name:** `ssot__OwnershipEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the ownership of the asset ends.

### OwnershipPercent

- **Field API Name:** `ssot__OwnershipPercent__c`
- **Data Type:** DOUBLE
- **Description:** The share owned by the party in percentage.

### OwnershipStartDateTime

- **Field API Name:** `ssot__OwnershipStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the ownership of the asset starts.

### PartyFinancialAssetStatus

- **Field API Name:** `ssot__PartyFinancialAssetStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the asset. For example, Active, Inactive.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party who owns the Asset.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### ValuationDate

- **Field API Name:** `ssot__ValuationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the valuation date.

### VerifiedById

- **Field API Name:** `VerifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who reviewed and approved the financial asset record during the verification process.
