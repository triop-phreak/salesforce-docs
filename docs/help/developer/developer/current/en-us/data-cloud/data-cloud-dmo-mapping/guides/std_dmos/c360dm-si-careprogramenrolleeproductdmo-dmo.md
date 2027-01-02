---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c366da87d4b3479ec074520fa93b9cca10582d4036d268b95405dc3a7e301d2
title: Care Program Enrollee Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramenrolleeproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleeproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acc7ec60264b29c06c70d58b27b1513c28431bb270d8d45835f1c1b1ddadf9f4
products:
  - Data 360
---
# Care Program Enrollee Product DMO

## Object Properties

**Object API Name:** `ssot__CareProgramEnrolleeProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareProgramProviderId** has a FOREIGNKEY relationship with the [Care Program Provider Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproviderproductdmo-dmo.md) `Id` field.
- **CareProgramProductId** has a FOREIGNKEY relationship with the [Care Program Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproductdmo-dmo.md) `Id` field.
- **CareProgramEnrolleeId** has a FOREIGNKEY relationship with the [Care Program Enrollee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.md) `Id` field.


## Fields

- [CareProgramEnrolleeId](#careprogramenrolleeid)
- [CareProgramEnrolleeProductStatus](#careprogramenrolleeproductstatus)
- [CareProgramProductId](#careprogramproductid)
- [CareProgramProviderId](#careprogramproviderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramEnrolleeId](#kq_careprogramenrolleeid)
- [KQ_CareProgramProductId](#kq_careprogramproductid)
- [KQ_CareProgramProviderId](#kq_careprogramproviderid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CareProgramEnrolleeId

- **Field API Name:** `ssot__CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** The care program enrollee associated with this care program product and/or care program provider.

### CareProgramEnrolleeProductStatus

- **Field API Name:** `ssot__CareProgramEnrolleeProductStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the care program product or service in relation to the care program provider and the care program enrollee (recipient) of the product or service.

### CareProgramProductId

- **Field API Name:** `ssot__CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** The care program product associated with this care program enrollee and care program provider.

### CareProgramProviderId

- **Field API Name:** `ssot__CareProgramProviderId__c`
- **Data Type:** TEXT
- **Description:** The care program provider associated with this care program enrollee and care program product.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramEnrolleeProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramEnrolleeId

- **Field API Name:** `KQ_CareProgramEnrolleeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramEnrolleeId

### KQ_CareProgramProductId

- **Field API Name:** `KQ_CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramProductId

### KQ_CareProgramProviderId

- **Field API Name:** `KQ_CareProgramProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramProviderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.
