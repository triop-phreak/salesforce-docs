---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31d182c2928aa3f2c7bdcbf0f11c092c3af7fe77ccb57b6efd523fe9d7d68da2
title: Hotel Stay Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-hotelstayemissionfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-hotelstayemissionfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b898dccf2036bf3cbc6b96c49dee6a81254bac8c52ed632e87267f90764c90e
products:
  - Data 360
---
# Hotel Stay Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__HotelStayEmissionFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmissionFactorDataSourceTxt](#emissionfactordatasourcetxt)
- [EmissionFactorUpdateYearCd](#emissionfactorupdateyearcd)
- [ExternalIdentifierTxt](#externalidentifiertxt)
- [HotelStayEmssnFctrName](#hotelstayemssnfctrname)
- [HotelStayEmssnInKgCo2eNightQty](#hotelstayemssninkgco2enightqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRecInd](#shouldlockdtastupdtforrecind)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmissionFactorDataSourceTxt

- **Field API Name:** `EmissionFactorDataSourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYearCd

- **Field API Name:** `EmissionFactorUpdateYearCd__c`
- **Data Type:** TEXT
- **Description:** The year when the emissions factor reference data was last updated by a publishing authority. Possible values are:

### ExternalIdentifierTxt

- **Field API Name:** `ExternalIdentifierTxt__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### HotelStayEmssnFctrName

- **Field API Name:** `HotelStayEmssnFctrName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### HotelStayEmssnInKgCo2eNightQty

- **Field API Name:** `HotelStayEmssnInKgCo2eNightQty__c`
- **Data Type:** DOUBLE
- **Description:** The impact of staying in a hotel. This value is measured in kg of CO2 equivalents per night.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HotelStayEmissionFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** The reference data load log record that's associated with the emissions factor.

### ShouldLockDtastUpdtForRecInd

- **Field API Name:** `ShouldLockDtastUpdtForRecInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the emissions factor record can be locked from dataset updates. The default value is
