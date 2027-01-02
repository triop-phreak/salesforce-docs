---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52447c74e4a265ad3442bdb82e2cfb058217133b256139a6ee842d2f36123763
title: Tax Document Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxdocumentitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdocumentitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 032dc8a773e356c11da0f1f948ee3277f12ee815aaa7e5bd2bc646f863e59568
products:
  - Data 360
---
# Tax Document Item DMO

A single reported line on a tax document, such as an employer-, bank-, or brokerage-reported income or withholding amount used for return pre-fill and reconciliation.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxDocumentItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxDocumentId** has a FOREIGNKEY relationship with the [Tax Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdocumentdmo-dmo.md) `Id` field.
- **ParentLineItemId** has a FOREIGNKEY relationship with the [Tax Document Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdocumentitemdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [LineReferenceTxt](#linereferencetxt)
- [ParentLineItemId](#parentlineitemid)
- [ReportedAmt](#reportedamt)
- [Subcategory](#subcategory)
- [TaxDocumentId](#taxdocumentid)

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** The category of the declaration item. Possible values are: Wages, Interest Income, Dividend Income, Capital Gains, Self Employment Income, Retirement Distribution, Mortgage Interest, Tuition Paid, Withholding Federal, Withholding State, Withholding FICA, Other.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The text description (for example, W-2 wages from Tech Industries or Mortgage interest on primary residence).

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this line item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### LineReferenceTxt

- **Field API Name:** `LineReferenceTxt__c`
- **Data Type:** TEXT
- **Description:** The specific box or line referenced (for example, Box 1 - Wages, tips, other compensation or Box 2 - Federal income tax withheld).

### ParentLineItemId

- **Field API Name:** `ParentLineItemId__c`
- **Data Type:** TEXT
- **Description:** The original line item that this corrected or amended report supersedes (for example, W-2c correcting a W-2).

### ReportedAmt

- **Field API Name:** `ReportedAmt__c`
- **Data Type:** CURRENCY
- **Description:** The positive monetary amount on this line.

### Subcategory

- **Field API Name:** `Subcategory__c`
- **Data Type:** TEXT
- **Description:** The second-level jurisdiction specific classification (for example, Employment, Self Employment, Interest, Dividend, Capital Gain Short, Capital Gain Long, Rental, Standard, Itemized, Section 80C, Section 80D, Child Tax, EITC).

### TaxDocumentId

- **Field API Name:** `TaxDocumentId__c`
- **Data Type:** TEXT
- **Description:** The parent tax document that contains this line item.
