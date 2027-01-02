---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 670676f5043aa3f9b257eb8e5b078ebd20630d24b422131c838010b195cf9ae0
title: Procurement Emission Factor Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-procurementemissionfactorsetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca9541cc9aca46b01a3dd0ddd0f523a5f551bc3070558e673bbd262c5bb1bae6
products:
  - Data 360
---
# Procurement Emission Factor Set DMO

## Object Properties

**Object API Name:** `ssot__ProcurementEmissionFactorSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmissionFactorDataSourceName](#emissionfactordatasourcename)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsComplete](#iscomplete)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The currency in which the expense was made.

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
- **Description:** The description of this dataset.

### EmissionFactorDataSourceName

- **Field API Name:** `ssot__EmissionFactorDataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYear

- **Field API Name:** `ssot__EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** The calendar year of the currency amounts in this dataset. This value is used to adjust emission factor rates for inflation.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProcurementEmissionFactorSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsComplete

- **Field API Name:** `ssot__IsComplete__c`
- **Data Type:** BOOLEAN
- **Description:** Whether you've entered all the required values.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this ProcurementEmissionFactorSet record. Maximum size is 255 characters.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.
