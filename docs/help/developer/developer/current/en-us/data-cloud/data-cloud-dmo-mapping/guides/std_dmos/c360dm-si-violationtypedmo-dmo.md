---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47e0008cddfa16db15c762439c53bbb33439601180afdbbe160aadf1e9256eb1
title: Violation Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-violationtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-violationtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6fbf8c486f1591e4984de76e3a3563de408aa90b3363169f3af5b79d8b63e92
products:
  - Data 360
---
# Violation Type DMO

## Object Properties

**Object API Name:** `ssot__ViolationType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ViolationTypeCategory](#violationtypecategory)
- [ViolationTypeName](#violationtypename)
- [ViolationTypeSeverity](#violationtypeseverity)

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
- **Description:** Description of the violation type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ViolationType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ViolationType's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ViolationTypeCategory

- **Field API Name:** `ssot__ViolationTypeCategory__c`
- **Data Type:** TEXT
- **Description:** Category of the violation For example, Health and Safety, Electrical, Building.

### ViolationTypeName

- **Field API Name:** `ViolationTypeName__c`
- **Data Type:** TEXT
- **Description:** Name of the violation.

### ViolationTypeSeverity

- **Field API Name:** `ssot__ViolationTypeSeverity__c`
- **Data Type:** TEXT
- **Description:** Severity of the violation. For example, Issue, Minor Violation, Major Violation.
