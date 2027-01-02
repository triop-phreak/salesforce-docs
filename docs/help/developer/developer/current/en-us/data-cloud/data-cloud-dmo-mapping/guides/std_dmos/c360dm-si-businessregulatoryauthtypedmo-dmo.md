---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bdce5e120e52a172580d8f2d99cb59f24f63013bb0d5dcf2c0e7cf250c31943
title: Business Regulatory Auth Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessregulatoryauthtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessregulatoryauthtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d54de78bfd3d1e983b6e4416d744da755eba812f8f30af79d22873bb84e79be
products:
  - Data 360
---
# Business Regulatory Auth Type DMO

## Object Properties

**Object API Name:** `ssot__BusinessRegulatoryAuthType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BusinessTypeId** has a FOREIGNKEY relationship with the [Business Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.md) `Id` field.
- **RegulatoryAuthorizationTypeId** has a FOREIGNKEY relationship with the [Regulatory Authorization Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthorizationtypedmo-dmo.md) `Id` field.


## Fields

- [BusinessTypeId](#businesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BusinessTypeId](#kq_businesstypeid)
- [KQ_Id](#kq_id)
- [KQ_RegulatoryAuthorizationTypeId](#kq_regulatoryauthorizationtypeid)
- [Name](#name)
- [RegulatoryAuthorizationTypeId](#regulatoryauthorizationtypeid)

### BusinessTypeId

- **Field API Name:** `ssot__BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** The business activity that's  associated with the authorization type.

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
- **Description:** Required. A unique, system-generated identifier for this BusinessRegulatoryAuthType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BusinessTypeId

- **Field API Name:** `KQ_BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RegulatoryAuthorizationTypeId

- **Field API Name:** `KQ_RegulatoryAuthorizationTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorizationTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the business regulatory authorization type.

### RegulatoryAuthorizationTypeId

- **Field API Name:** `ssot__RegulatoryAuthorizationTypeId__c`
- **Data Type:** TEXT
- **Description:** The authorization type that's  associated with the business activity.
