---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa4116985fb9baa2685b1011dbcb8fdd8455cac95509cd3cd8d139a48fbad53b
title: Repossession Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c46f3a620551af1838c256ea977dc7a4527f5a8e9164f89da264c3a5e0e7413
products:
  - Data 360
---
# Repossession Item DMO

An individual asset targeted for recovery within a case, such as a vehicle, equipment, or party financial asset. Tracks initiation and completion dates, stage, and an on-hold flag. Auto-numbered REPIT-{000000000}.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionId** has a FOREIGNKEY relationship with the [Repossession DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessiondmo-dmo.md) `Id` field.
- **PartyFinancialAssetId** has a FOREIGNKEY relationship with the [Party Financial Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RelatedItemId** has a FOREIGNKEY relationship with the [Party Financial Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.md) `Id` field.
- **RelatedItemId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **VehicleId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApprovalStatus](#approvalstatus)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDate](#completiondate)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InitiationDate](#initiationdate)
- [InternalOrganizationId](#internalorganizationid)
- [IsOnHold](#isonhold)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PartyFinancialAssetId](#partyfinancialassetid)
- [RelatedItemId](#relateditemid)
- [RelatedItemObject](#relateditemobject)
- [RepossessionId](#repossessionid)
- [RepossessionItemName](#repossessionitemname)
- [Stage](#stage)
- [VehicleId](#vehicleid)

### ApprovalStatus

- **Field API Name:** `ApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the repossession item is approved and allowed to proceed.

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** The physical property, such as a vehicle or equipment, being targeted for recovery as the repossession item.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDate

- **Field API Name:** `CompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the repossession for the item was finalized or the asset was successfully secured.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InitiationDate

- **Field API Name:** `InitiationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the recovery activity for the repossession item was initiated.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsOnHold

- **Field API Name:** `IsOnHold__c`
- **Data Type:** BOOLEAN
- **Description:** An indicator used to pause work on this specific item due to legal or operational constraints.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### PartyFinancialAssetId

- **Field API Name:** `PartyFinancialAssetId__c`
- **Data Type:** TEXT
- **Description:** The party financial asset record associated with the repossession item.

### RelatedItemId

- **Field API Name:** `RelatedItemId__c`
- **Data Type:** TEXT
- **Description:** The related item associated with the repossession item which can be either a party financial asset or an asset record, establishing a relationship with the repossession record.

### RelatedItemObject

- **Field API Name:** `RelatedItemObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Related Item Id, such as PartyFinancialAsset or Asset.

### RepossessionId

- **Field API Name:** `RepossessionId__c`
- **Data Type:** TEXT
- **Description:** The repossession record associated with the repossession item.

### RepossessionItemName

- **Field API Name:** `RepossessionItemName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession item (autonumber format REPIT-{000000000}).

### Stage

- **Field API Name:** `Stage__c`
- **Data Type:** TEXT
- **Description:** The current stage of the repossession item.

### VehicleId

- **Field API Name:** `VehicleId__c`
- **Data Type:** TEXT
- **Description:** The vehicle being recovered, related to the asset associated with the repossession item.
