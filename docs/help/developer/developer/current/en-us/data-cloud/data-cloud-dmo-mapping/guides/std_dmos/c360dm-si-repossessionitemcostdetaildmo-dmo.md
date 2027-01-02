---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d52493258d45ef59f346c78e86cac5a3b91a06c3e76b6e9a47ea50c612672c
title: Repossession Item Cost Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitemcostdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemcostdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a2317c925b683edcf91e4e725c9d5ce3314ae9c59795b927aa12fe3a67f8d0
products:
  - Data 360
---
# Repossession Item Cost Detail DMO

Line-level cost detail for an item cost, including cost book entry, product, and cost amount.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItemCostDetail_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemCostId** has a FOREIGNKEY relationship with the [Repossession Item Cost DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemcostdmo-dmo.md) `Id` field.
- **CostbookEntryId** has a FOREIGNKEY relationship with the [Cost Book Entry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-costbookentrydmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostAmt](#costamt)
- [CostbookEntryId](#costbookentryid)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [ProductId](#productid)
- [RepossessionItemCostDetailName](#repossessionitemcostdetailname)
- [RepossessionItemCostId](#repossessionitemcostid)
- [Status](#status)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostAmt

- **Field API Name:** `CostAmt__c`
- **Data Type:** CURRENCY
- **Description:** The specific currency amount for this individual line item.

### CostbookEntryId

- **Field API Name:** `CostbookEntryId__c`
- **Data Type:** TEXT
- **Description:** The costbook entry record associated with the repossession item cost detail record, linking the item to a pre-defined standard rate or unit price for the service.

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

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product2 entry associated with the repossession item cost detail.

### RepossessionItemCostDetailName

- **Field API Name:** `RepossessionItemCostDetailName__c`
- **Data Type:** TEXT
- **Description:** The record name for the repossession item cost detail.

### RepossessionItemCostId

- **Field API Name:** `RepossessionItemCostId__c`
- **Data Type:** TEXT
- **Description:** The repossession item cost record associated with the repossession item cost detail record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the cost item.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The nature of the repossession cost item, such as labor, administrative, or surcharge.
