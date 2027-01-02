---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b326100964f297b1c90a00204a58e9848e5280a86e0ae3927ea3621dc4ad23c
title: Warranty Term DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-warrantytermdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-warrantytermdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aca332aa0fd06a189de28cabd610991f7498d173c8a3609171d7004637b376b0
products:
  - Data 360
---
# Warranty Term DMO

## Object Properties

**Object API Name:** `ssot__WarrantyTerm__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PriceBookId** has a FOREIGNKEY relationship with the [Price Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveStartDateSource](#effectivestartdatesource)
- [ExchangeType](#exchangetype)
- [ExclusionsTermText](#exclusionstermtext)
- [ExpensesCoveredDurationNumber](#expensescovereddurationnumber)
- [ExpensesCoveredDurationTimeUOM](#expensescovereddurationtimeuom)
- [ExpensesCoveredPercent](#expensescoveredpercent)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsTransferrable](#istransferrable)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PriceBookId](#kq_pricebookid)
- [LaborCoveredDurationNumber](#laborcovereddurationnumber)
- [LaborCoveredDurationTimeUOM](#laborcovereddurationtimeuom)
- [LaborCoveredPercent](#laborcoveredpercent)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OwnerId](#ownerid)
- [PartsCoveredDurationNumber](#partscovereddurationnumber)
- [PartsCoveredDurationTimeUOM](#partscovereddurationtimeuom)
- [PartsCoveredPercent](#partscoveredpercent)
- [PriceBookId](#pricebookid)
- [SystemModstamp](#systemmodstamp)
- [UsageCoveredPercent](#usagecoveredpercent)
- [UsageCoveredUOM](#usagecovereduom)
- [WarrantyDurationTermNumber](#warrantydurationtermnumber)
- [WarrantyDurationTimeUOM](#warrantydurationtimeuom)
- [WarrantyTermCode](#warrantytermcode)
- [WarrantyType](#warrantytype)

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
- **Description:** Description of the warranty term.

### EffectiveStartDateSource

- **Field API Name:** `ssot__EffectiveStartDateSource__c`
- **Data Type:** TEXT
- **Description:** Defines the source of data used for a warranty's effective date: InstallDate, Manufacture Date, or DatePurchase.

### ExchangeType

- **Field API Name:** `ssot__ExchangeType__c`
- **Data Type:** TEXT
- **Description:** The type of exchange offered.

### ExclusionsTermText

- **Field API Name:** `ssot__ExclusionsTermText__c`
- **Data Type:** TEXT
- **Description:** A free-text explanation of any limitations on the warranty, for example only use the product when the temperature is over 32 degrees Fahrenheit.

### ExpensesCoveredDurationNumber

- **Field API Name:** `ssot__ExpensesCoveredDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long the warranty covers Expenses.

### ExpensesCoveredDurationTimeUOM

- **Field API Name:** `ssot__ExpensesCoveredDurationTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The time unit of measure applicable to the Warranty Duration, for example Day, Week, Month or Year.

### ExpensesCoveredPercent

- **Field API Name:** `ssot__ExpensesCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any expense bill is covered by the Warranty. The customer is required to cover the balance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WarrantyTerm record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Defines whether the warranty term is active.

### IsTransferrable

- **Field API Name:** `ssot__IsTransferrable__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is transferrable.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PriceBookId

- **Field API Name:** `KQ_PriceBookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriceBookId

### LaborCoveredDurationNumber

- **Field API Name:** `ssot__LaborCoveredDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long the warranty covers Labor.

### LaborCoveredDurationTimeUOM

- **Field API Name:** `ssot__LaborCoveredDurationTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The time unit of measure applicable to the Warranty Duration, for example Day, Week, Month or Year.

### LaborCoveredPercent

- **Field API Name:** `ssot__LaborCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any labor bill is covered by the Warranty. The customer is required to cover the balance.

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Warranty Term, for example Full Replacement 1 year.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The warranty term’s assigned owner.

### PartsCoveredDurationNumber

- **Field API Name:** `ssot__PartsCoveredDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long the warranty covers Parts.

### PartsCoveredDurationTimeUOM

- **Field API Name:** `ssot__PartsCoveredDurationTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The time unit of measure applicable to the Warranty Duration, for example Day, Week, Month or Year.

### PartsCoveredPercent

- **Field API Name:** `ssot__PartsCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any parts bill is covered by the Warranty. The customer is required to cover the balance.

### PriceBookId

- **Field API Name:** `ssot__PriceBookId__c`
- **Data Type:** TEXT
- **Description:** A price book is a list of products and their associated prices. Each product and its price is called a price book entry.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### UsageCoveredPercent

- **Field API Name:** `ssot__UsageCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any usage bill is covered by the Warranty. The customer is required to cover the balance.

### UsageCoveredUOM

- **Field API Name:** `ssot__UsageCoveredUOM__c`
- **Data Type:** TEXT
- **Description:** Unit of Measure for the Usage Percent.

### WarrantyDurationTermNumber

- **Field API Name:** `ssot__WarrantyDurationTermNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long the warranty is in effect.

### WarrantyDurationTimeUOM

- **Field API Name:** `ssot__WarrantyDurationTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The time unit of measure applicable to the Warranty Duration, for example Day, Week, Month or Year.

### WarrantyTermCode

- **Field API Name:** `ssot__WarrantyTermCode__c`
- **Data Type:** TEXT
- **Description:** A short alphanumeric value that can be used to refer to a Warranty Term.

### WarrantyType

- **Field API Name:** `ssot__WarrantyType__c`
- **Data Type:** TEXT
- **Description:** The type of warranty.
