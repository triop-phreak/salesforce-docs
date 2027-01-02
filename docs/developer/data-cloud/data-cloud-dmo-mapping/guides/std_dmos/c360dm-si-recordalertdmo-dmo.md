---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0e3a31648c16782c8302a55bc3d2d54f5ca3cb234446aee4f3afc7e93bed892
title: Record Alert DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recordalertdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recordalertdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bde1d79bc14992bc1fa7795e4b6551f909817f2303c73a99808663b810c3c643
products:
  - Data 360
---
# Record Alert DMO

## Object Properties

**Object API Name:** `ssot__RecordAlert__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ReferenceContextId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **ReferenceContextId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceContextId](#kq_referencecontextid)
- [MessageText](#messagetext)
- [Name](#name)
- [RecordAlertPriority](#recordalertpriority)
- [RecordAlertSeverity](#recordalertseverity)
- [ReferenceContextId](#referencecontextid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated account for which the alert is generated.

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
- **Description:** Description of the Record Alert.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RecordAlert record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Flag to specify if the alert is active.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceContextId

- **Field API Name:** `KQ_ReferenceContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceContextId

### MessageText

- **Field API Name:** `ssot__MessageText__c`
- **Data Type:** TEXT
- **Description:** Main content of the alert.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Record Alert.

### RecordAlertPriority

- **Field API Name:** `ssot__RecordAlertPriority__c`
- **Data Type:** TEXT
- **Description:** Referene to the Record Alert Priority.

### RecordAlertSeverity

- **Field API Name:** `ssot__RecordAlertSeverity__c`
- **Data Type:** TEXT
- **Description:** Referene to the Record Alert Severity.

### ReferenceContextId

- **Field API Name:** `ssot__ReferenceContextId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated context object such as Financial Account.
