---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02765a0af7a447541be93c45561a2cf74ae4daeba4442e3eace74b11c8f287de
title: Asset Warranty Term DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetwarrantytermdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetwarrantytermdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac2dd1666dd6ad2d4bede4d5fc65bb8aab5617dc2acc3b2fea30dac134a0601e
products:
  - Data 360
---
# Asset Warranty Term DMO

## Object Properties

**Object API Name:** `ssot__AssetWarrantyTerm__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **WarrantyTermId** has a FOREIGNKEY relationship with the [Warranty Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-warrantytermdmo-dmo.md) `Id` field.
- **PriceBookId** has a FOREIGNKEY relationship with the [Price Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [AssetWarrantyNumber](#assetwarrantynumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [ExchangeType](#exchangetype)
- [ExclusionsTerm](#exclusionsterm)
- [ExpensesCoveredEndDate](#expensescoveredenddate)
- [ExpensesCoveredPercent](#expensescoveredpercent)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsTransferable](#istransferable)
- [KQ_AssetId](#kq_assetid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_PriceBookId](#kq_pricebookid)
- [KQ_WarrantyTermId](#kq_warrantytermid)
- [LaborCoveredEndDate](#laborcoveredenddate)
- [LaborCoveredPercent](#laborcoveredpercent)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PartsCoveredEndDate](#partscoveredenddate)
- [PartsCoveredPercent](#partscoveredpercent)
- [PriceBookId](#pricebookid)
- [StartDateTime](#startdatetime)
- [SystemModstamp](#systemmodstamp)
- [WarrantyTermId](#warrantytermid)
- [WarrantyType](#warrantytype)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Property owned by a person or organzation, regarded as having value and available to meet debts, commitments, legacies or operational needs.

### AssetWarrantyNumber

- **Field API Name:** `ssot__AssetWarrantyNumber__c`
- **Data Type:** TEXT
- **Description:** A user-facing ID that's  may be set using auto-number.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date the Warranty is in effect for the Asset.

### ExchangeType

- **Field API Name:** `ssot__ExchangeType__c`
- **Data Type:** TEXT
- **Description:** The type of exchange offered:  - AdvanceExchange  - Loaner  - ReturnExchange.

### ExclusionsTerm

- **Field API Name:** `ssot__ExclusionsTerm__c`
- **Data Type:** TEXT
- **Description:** Specific to this Asset, a free-text explanation of any limitations on the warranty, for example only use the product when the temperature is over 32 degrees Fahrenheit.

### ExpensesCoveredEndDate

- **Field API Name:** `ssot__ExpensesCoveredEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expenses covered end date.

### ExpensesCoveredPercent

- **Field API Name:** `ssot__ExpensesCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any expense bill is covered by the Warranty. The customer is required to cover the balance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssetWarrantyTerm record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsTransferable

- **Field API Name:** `ssot__IsTransferable__c`
- **Data Type:** TEXT
- **Description:** Whether the warranty can be transferred to a new owner.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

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

### KQ_PriceBookId

- **Field API Name:** `KQ_PriceBookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriceBookId

### KQ_WarrantyTermId

- **Field API Name:** `KQ_WarrantyTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WarrantyTermId

### LaborCoveredEndDate

- **Field API Name:** `ssot__LaborCoveredEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the labor covered end date.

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
- **Description:** Name of a Service Plan Asset.

### PartsCoveredEndDate

- **Field API Name:** `ssot__PartsCoveredEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the parts covered end date.

### PartsCoveredPercent

- **Field API Name:** `ssot__PartsCoveredPercent__c`
- **Data Type:** DOUBLE
- **Description:** What portion of any parts bill is covered by the Warranty. The customer is required to cover the balance.

### PriceBookId

- **Field API Name:** `ssot__PriceBookId__c`
- **Data Type:** TEXT
- **Description:** A price book is a list of products and their associated prices. Each product and its price is called a price book entry.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The first date the Warranty is in effect for the Asset.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### WarrantyTermId

- **Field API Name:** `ssot__WarrantyTermId__c`
- **Data Type:** TEXT
- **Description:** A term of the Warranty that's  applicable to this Asset.

### WarrantyType

- **Field API Name:** `ssot__WarrantyType__c`
- **Data Type:** TEXT
- **Description:** Categories of warranty coverage such as Lifetime, Limited Replacement and Satisfaction Guaranteed.
