---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b702f98cbf5d42c15d83f97b4ed1f826c1389057d8bf40ce8ab3ad41e9eb54
title: Repossession Item Cost DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitemcostdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemcostdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0af7c9313076fa741fbdc59f6103da431b495d99b0bfc3e37b6d4a6877ed0fe9
products:
  - Data 360
---
# Repossession Item Cost DMO

Rolled-up cost of recovering a repossession item, tied to a cost book.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItemCost_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **CostbookId** has a FOREIGNKEY relationship with the [Cost Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-costbookdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostbookId](#costbookid)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [RepossessionItemCostName](#repossessionitemcostname)
- [RepossessionItemId](#repossessionitemid)
- [Status](#status)
- [TotalCostAmt](#totalcostamt)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostbookId

- **Field API Name:** `CostbookId__c`
- **Data Type:** TEXT
- **Description:** The costbook record associated with the repossession item cost record to define the standard price list or a vendor rate card, ensuring that the costs being applied align with pre-negotiated contracts.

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

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### RepossessionItemCostName

- **Field API Name:** `RepossessionItemCostName__c`
- **Data Type:** TEXT
- **Description:** The record name for the repossession item cost.

### RepossessionItemId

- **Field API Name:** `RepossessionItemId__c`
- **Data Type:** TEXT
- **Description:** The repossession item record associated with the repossession item cost record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the cost.

### TotalCostAmt

- **Field API Name:** `TotalCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** A derived currency amount that represents the final expense value collected from the associated repossession item cost detail records.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The categorized picklist defining the nature of the expense, crucial for financial reporting and tax categorization.
