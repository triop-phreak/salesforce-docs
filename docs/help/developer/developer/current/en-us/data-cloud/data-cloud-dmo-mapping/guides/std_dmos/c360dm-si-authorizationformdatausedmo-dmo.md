---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 840301a8991349fe1dbd6148200edb3a751f531b47b6f136fcab66f8b4925d0a
title: Authorization Form Data Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationformdatausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformdatausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b53466c5e1f26908a21571cc6dd5113755ac5584b8a511b57f1a6111d0700672
products:
  - Data 360
---
# Authorization Form Data Use DMO

Represents the data use consented to in an Authorization Form.

## Object Properties

**Object API Name:** `ssot__AuthorizationFormDataUse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DataUsePurposeId** has a FOREIGNKEY relationship with the [Data Use Purpose DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.md) `Id` field.
- **AuthorizationFormId** has a FOREIGNKEY relationship with the [Authorization Form DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformdmo-dmo.md) `Id` field.


## Fields

- [AuthorizationFormId](#authorizationformid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUsePurposeId](#datausepurposeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthorizationFormId](#kq_authorizationformid)
- [KQ_DataUsePurposeId](#kq_datausepurposeid)
- [KQ_Id](#kq_id)

### AuthorizationFormId

- **Field API Name:** `ssot__AuthorizationFormId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the associated authorization form record.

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

### DataUsePurposeId

- **Field API Name:** `ssot__DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** Required. The data use purpose record associated with the authorization form.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AuthorizationFormDataUse record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthorizationFormId

- **Field API Name:** `KQ_AuthorizationFormId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationFormId

### KQ_DataUsePurposeId

- **Field API Name:** `KQ_DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DataUsePurposeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
