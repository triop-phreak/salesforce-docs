---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6518a7681b2dfafd2b9efc6473ede3894c2a069d9842e0a9d27b2ee351ede4c
title: Authorization Tier Object DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationtierobjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationtierobjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dd4609a29b6b3378eaac67d0354d2d12edca3351279cdcbe841c64de6f2ee8a
products:
  - Data 360
---
# Authorization Tier Object DMO

Defines the objects needed under a parent authorization tier definition. Each record maps an entity API name permitted for that authorization tier.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AuthorizationTierObject_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AuthorizationTierDefinitionId** has a FOREIGNKEY relationship with the [Authorization Tier Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationtierdefinitiondmo-dmo.md) `Id` field.


## Fields

- [AuthorizationTierDefinitionId](#authorizationtierdefinitionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [Name](#name)
- [ObjectApiName](#objectapiname)

### AuthorizationTierDefinitionId

- **Field API Name:** `AuthorizationTierDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The parent authorization tier definition associated with the authorization tier object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A detailed description of the authorization tier object.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the authorization tier object ends.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the authorization tier object starts.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique, system-generated 18-character identifier for the authorization tier object.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** Name of the authorization tier object.

### ObjectApiName

- **Field API Name:** `ObjectApiName__c`
- **Data Type:** TEXT
- **Description:** Specifies the API name of an object required for this authorization tier.
