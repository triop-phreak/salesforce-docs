---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24e4a5cfb152202010c984d276a8c4e9aaaf34557b33ca4cea8c7938ec159336
title: Rental Car Emission Factor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rentalcaremissionsfactordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rentalcaremissionsfactordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d42e054e3e69e8c6ac1417b3f7ad2281f357594ec2aad791be8287c5efd5ffa
products:
  - Data 360
---
# Rental Car Emission Factor DMO

## Object Properties

**Object API Name:** `ssot__RentalCarEmissionsFactor__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OtherEmssnFctrId** has a FOREIGNKEY relationship with the [Other Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-otheremissionsfactorsetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmissionFactorDataSourceName](#emissionfactordatasourcename)
- [EmissionFactorUpdateYear](#emissionfactorupdateyear)
- [ExternalIdentifier](#externalidentifier)
- [FuelEfficiencyNumber](#fuelefficiencynumber)
- [FuelEfficiencyUnit](#fuelefficiencyunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OtherEmssnFctrId](#kq_otheremssnfctrid)
- [Name](#name)
- [OtherEmssnFctrId](#otheremssnfctrid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the rental car emissions factor. Maximum size is 255 characters.

### EmissionFactorDataSourceName

- **Field API Name:** `ssot__EmissionFactorDataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the emissions factor reference data.

### EmissionFactorUpdateYear

- **Field API Name:** `ssot__EmissionFactorUpdateYear__c`
- **Data Type:** TEXT
- **Description:** The year in which this reference data for the emissions factor was most recently updated.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier for the emissions factor.

### FuelEfficiencyNumber

- **Field API Name:** `ssot__FuelEfficiencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The fuel efficiency of the vehicle.

### FuelEfficiencyUnit

- **Field API Name:** `ssot__FuelEfficiencyUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for fuel efficiency.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RentalCarEmissionsFactor record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OtherEmssnFctrId

- **Field API Name:** `KQ_OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OtherEmssnFctrId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### OtherEmssnFctrId

- **Field API Name:** `ssot__OtherEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The other emission factor set record containing global warming potential values for CH4 and N2O.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ssot__ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the emissions factor record can be locked from dataset updates.
