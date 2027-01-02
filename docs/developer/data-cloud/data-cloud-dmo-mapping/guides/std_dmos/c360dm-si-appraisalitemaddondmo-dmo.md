---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7add6067fd5df4ac86a7dc19949c21c256262da05a4ddb63eae7614896ad77e2
title: Appraisal Item Add On DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-appraisalitemaddondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemaddondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4b5038e1dd66735f17f103dd7667004dcb035f090123f295229268033993ca8
products:
  - Data 360
---
# Appraisal Item Add On DMO

Represents an add-on product, such as an accessory, that complements or enhances the item that is appraised.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AppraisalItemAddOn_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AppraisalItemId** has a FOREIGNKEY relationship with the [Appraisal Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemdmo-dmo.md) `Id` field.


## Fields

- [AppraisalItemAddOnName](#appraisalitemaddonname)
- [AppraisalItemAddOnType](#appraisalitemaddontype)
- [AppraisalItemId](#appraisalitemid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AppraisalItemId](#kq_appraisalitemid)
- [KQ_Id](#kq_id)
- [UnitPriceAmt](#unitpriceamt)

### AppraisalItemAddOnName

- **Field API Name:** `AppraisalItemAddOnName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal item add on name.

### AppraisalItemAddOnType

- **Field API Name:** `AppraisalItemAddOnType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal item add on type.

### AppraisalItemId

- **Field API Name:** `AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AppraisalItemId

- **Field API Name:** `KQ_AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisalItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### UnitPriceAmt

- **Field API Name:** `UnitPriceAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the unit price amt. Do not include currency symbols or commas.
