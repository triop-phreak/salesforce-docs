---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f67a17cc73abd7475d45eeca8f172929da253d205e1e3d6520f549b0b36b63b5
title: Care Program Provider Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramproviderproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproviderproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e7798d1e05c9761c8d20f553b5265fefd17f814f61a79348ba15fd279fb1eb4
products:
  - Data 360
---
# Care Program Provider Product DMO

## Object Properties

**Object API Name:** `ssot__CareProgramProviderProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CareProgramProductId** has a FOREIGNKEY relationship with the [Care Program Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramproductdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CareProgramContactId](#careprogramcontactid)
- [CareProgramProductId](#careprogramproductid)
- [CareProgramProviderProductStatus](#careprogramproviderproductstatus)
- [CareProgramProviderRole](#careprogramproviderrole)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareProgramProductId](#kq_careprogramproductid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account/business entity that's  providing the care program product/service to an care program enrollee.

### CareProgramContactId

- **Field API Name:** `ssot__CareProgramContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with corresponding care program.

### CareProgramProductId

- **Field API Name:** `ssot__CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** The care program product to which this care program provider is associated.

### CareProgramProviderProductStatus

- **Field API Name:** `ssot__CareProgramProviderProductStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a care program provider in relation to a care program product.

### CareProgramProviderRole

- **Field API Name:** `ssot__CareProgramProviderRole__c`
- **Data Type:** TEXT
- **Description:** The type of organization delivering the services included in the program.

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
- **Description:** Required. A unique, system-generated identifier for this CareProgramProviderProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareProgramProductId

- **Field API Name:** `KQ_CareProgramProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramProductId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Care Program Provider.
