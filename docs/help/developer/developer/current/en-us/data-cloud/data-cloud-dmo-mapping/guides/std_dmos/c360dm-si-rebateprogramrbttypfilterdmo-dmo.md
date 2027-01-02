---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 321e4bb943e181abed7ef1a7960db8e6070d27bd01ff6402b1fa2d85f69d0ed5
title: Rebate Program Rbt Typ Filter DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrbttypfilterdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttypfilterdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0295daae67013e2b44962c86be1ec8d155f9d003ed2120a4a26e22da5f32008
products:
  - Data 360
---
# Rebate Program Rbt Typ Filter DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRbtTypFilter_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramRebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FilterFieldName](#filterfieldname)
- [FilterName](#filtername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProgramRebateTypeId](#kq_programrebatetypeid)
- [OperatorName](#operatorname)
- [ProgramRebateTypeId](#programrebatetypeid)
- [SequenceNumber](#sequencenumber)
- [ValueText](#valuetext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Audit Column

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FilterFieldName

- **Field API Name:** `FilterFieldName__c`
- **Data Type:** TEXT
- **Description:** The field name to use for the program rebate type filter.

### FilterName

- **Field API Name:** `FilterName__c`
- **Data Type:** TEXT
- **Description:** Name of the Filter

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramRebateTypeId

- **Field API Name:** `KQ_ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeId

### OperatorName

- **Field API Name:** `OperatorName__c`
- **Data Type:** TEXT
- **Description:** The filter operator. The valid values are: Equals, Excludes, GreaterOrEqual, GreaterThan, Includes, LessOrEqual, LessThan, NotContain, NotEqual

### ProgramRebateTypeId

- **Field API Name:** `ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** The parent program rebate type associated with the filter.

### SequenceNumber

- **Field API Name:** `SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The unique sequence number for each condition within the program rebate type filter.

### ValueText

- **Field API Name:** `ValueText__c`
- **Data Type:** TEXT
- **Description:** The value for filtering the program rebate type.
