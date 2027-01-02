---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfc6a0ada84e4639fd7a774063819f8dc3c76b11bb24940b88a4b864a4a1b747
title: Opportunity Split DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunitysplitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitysplitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80fd85722021f0e49aed80389c5e378cc043539868630a28e620683585cf108f
products:
  - Data 360
---
# Opportunity Split DMO

## Object Properties

**Object API Name:** `ssot__OpportunitySplit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [HasOpportunityLineItemSplit](#hasopportunitylineitemsplit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [OpportunityId](#opportunityid)
- [OpportunitySplitTypeId](#opportunitysplittypeid)
- [SalesTerritoryId](#salesterritoryid)
- [SplitAmount](#splitamount)
- [SplitAmt](#splitamt)
- [SplitNoteText](#splitnotetext)
- [SplitOwnerId](#splitownerid)
- [SplitPercent](#splitpercent)
- [SystemModstamp](#systemmodstamp)
- [UserId](#userid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Description of an Opprtuntity Split.

### HasOpportunityLineItemSplit

- **Field API Name:** `ssot__HasOpportunityLineItemSplit__c`
- **Data Type:** BOOLEAN
- **Description:** Read-only. Whether the opportunity split has a split on the opportunity line item level (true) or not (false).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OpportunitySplit record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The ID of the opportunity for which the split is being created.

### OpportunitySplitTypeId

- **Field API Name:** `ssot__OpportunitySplitTypeId__c`
- **Data Type:** TEXT
- **Description:** Required. Auto-generated, numeric ID for the split type defined by the OpportunitySplitType object. If this field is blank, the system automatically specifies the default split type for the Opportunity amount, which is validated to 100%. This field is a relationship field. Maximum size is 36 characters

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** ID of the associated territory. This field is a relationship field. Maximum size is 15 characters.

### SplitAmount

- **Field API Name:** `ssot__SplitAmount__c`
- **Data Type:** DOUBLE
- **Description:** The Monetary amount of the split.

### SplitAmt

- **Field API Name:** `ssot__SplitAmt__c`
- **Data Type:** CURRENCY
- **Description:** The Monetary amount of the split.

### SplitNoteText

- **Field API Name:** `ssot__SplitNoteText__c`
- **Data Type:** TEXT
- **Description:** Notes or comments about the split. Label is Split Note. Maximum size is 255.

### SplitOwnerId

- **Field API Name:** `ssot__SplitOwnerId__c`
- **Data Type:** TEXT
- **Description:** The opportunity owner.

### SplitPercent

- **Field API Name:** `ssot__SplitPercent__c`
- **Data Type:** DOUBLE
- **Description:** Split percentage that this team member receives. If the split type is validated to a 100% total, this number can range from 0 to 100. If the total isn’t validated, this number can range from 0 to 1,000. Label is Split (%).

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### UserId

- **Field API Name:** `ssot__UserId__c`
- **Data Type:** TEXT
- **Description:** A system user, who is usually a member of the Opportunity Team, who is the designee of the opportunity split.
