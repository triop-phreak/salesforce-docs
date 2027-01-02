---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6c3978210d0570da82a05924d5718075e778e569bac1105e71f642e095083b
title: Tax Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9785bd6090e2f5a2d4ca2455be144a492ec71e8d1740b95107206ccaafcb291e
products:
  - Data 360
---
# Tax Type DMO

Reference entity that defines the tax categories administered by a tax authority, including the administering authority and subcategory (for example, income, payroll, sales, GST, VAT).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [AuthorityName](#authorityname)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [Status](#status)
- [Subcategory](#subcategory)
- [TaxTypeName](#taxtypename)

### AuthorityName

- **Field API Name:** `AuthorityName__c`
- **Data Type:** TEXT
- **Description:** The authority that administers this tax type. Possible values are: Internal Revenue Service (IRS), California Franchise Tax Board (FTB), His Majesty's Revenue and Customs (HMRC), or Income Tax Department.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** The tax category. Possible values are: Income, Payroll, Sales, Property, Estate, Excise, GST, VAT, Customs, Capital Gains, or Other.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was created.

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
- **Description:** The unique identifier for this tax type.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was last modified.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the tax type is active (true) or inactive (false).

### Subcategory

- **Field API Name:** `Subcategory__c`
- **Data Type:** TEXT
- **Description:** The subcategory of this tax type. Possible values are: Federal, State, Provincial, Municipal, Central, or Regional.

### TaxTypeName

- **Field API Name:** `TaxTypeName__c`
- **Data Type:** TEXT
- **Description:** The display name in the format [TaxType] - [TaxSubtype]. For example, "Income - Federal" and "Payroll - State".
