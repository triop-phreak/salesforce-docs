---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9bc4bb1b92588aeda5fcc73d4a0173792d9afb38ab158f5d884a79c1e72d76a
title: Business Insight Indicator DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessinsightindicatordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessinsightindicatordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7d3204cb4079a92b10b76c7c39273e2ead07b7ff1b109b35c53cd2e8bf99657
products:
  - Data 360
---
# Business Insight Indicator DMO

Represents an indicator associated with a Business Insight, capturing the specific driver and its measured value.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BusinessInsightIndicator_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BusinessInsightId** has a FOREIGNKEY relationship with the [Business Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessinsightdmo-dmo.md) `Id` field.


## Fields

- [BusinessInsightId](#businessinsightid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndicatorTypeText](#indicatortypetext)
- [IndicatorValueText](#indicatorvaluetext)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BusinessInsightId](#kq_businessinsightid)
- [KQ_Id](#kq_id)

### BusinessInsightId

- **Field API Name:** `BusinessInsightId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent BusinessInsight.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created this record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this Business Insight Indicator record. Maximum size is 36 characters.

### IndicatorTypeText

- **Field API Name:** `IndicatorTypeText__c`
- **Data Type:** TEXT
- **Description:** The specific driver contributing to the insight. This field identifies which element of the scenario is being measured.

### IndicatorValueText

- **Field API Name:** `IndicatorValueText__c`
- **Data Type:** TEXT
- **Description:** The specific value associated with IndicatorType.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BusinessInsightId

- **Field API Name:** `KQ_BusinessInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessInsightId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
