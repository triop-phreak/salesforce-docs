---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ea1b5e8abd56d77c1195b25e639167ae1ac881d70826e64665593d9703962c1
title: Action Plan Template Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplantemplateversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 771748cb2241db85fab63fbf7212a0e05c9f78db586b31ee153626e7db563a8b
products:
  - Data 360
---
# Action Plan Template Version DMO

## Object Properties

**Object API Name:** `ssot__ActionPlanTemplateVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActionPlanTemplateId** has a FOREIGNKEY relationship with the [Action Plan Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplatedmo-dmo.md) `Id` field.


## Fields

- [ActionPlanTemplateId](#actionplantemplateid)
- [ActivationDateTime](#activationdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InactivationDateTime](#inactivationdatetime)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActionPlanTemplateId](#kq_actionplantemplateid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Status](#status)
- [VersionNumber](#versionnumber)

### ActionPlanTemplateId

- **Field API Name:** `ssot__ActionPlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** The Action Plan Template this version represents.

### ActivationDateTime

- **Field API Name:** `ssot__ActivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this version of the Action Plan Template became active.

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
- **Description:** Required. A unique, system-generated identifier for this ActionPlanTemplateVersion record. Maximum size is 15 characters.

### InactivationDateTime

- **Field API Name:** `ssot__InactivationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this Action Plan Template Version became inactive.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActionPlanTemplateId

- **Field API Name:** `KQ_ActionPlanTemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan Template Version.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Action Plan Template Version Possible values are Draft, Obsolete, and Published.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The index number of the Action Plan Template Version.
