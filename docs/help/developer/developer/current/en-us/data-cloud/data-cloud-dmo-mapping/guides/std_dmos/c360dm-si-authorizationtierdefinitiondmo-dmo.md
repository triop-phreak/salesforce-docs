---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad07948e9954f0b87bef5f35a772db4a042b6f485363b6c5b61e86aa7260e06c
title: Authorization Tier Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationtierdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationtierdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aead29ed240caabb14169f8a2adaace2b8b0933783632f6f0425b8a6705a29b
products:
  - Data 360
---
# Authorization Tier Definition DMO

Defines the tier structure used to appoint authorized representatives and govern consent intake for the primary applicant.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AuthorizationTierDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [AuthorizationTierName](#authorizationtiername)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultRevocationIntervalCount](#defaultrevocationintervalcount)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TierType](#tiertype)

### AuthorizationTierName

- **Field API Name:** `AuthorizationTierName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the authorization tier definition formatted as ATD-{000000}.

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

### DefaultRevocationIntervalCount

- **Field API Name:** `DefaultRevocationIntervalCount__c`
- **Data Type:** DOUBLE
- **Description:** The default number of days before an authorized representative's access is automatically revoked.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A detailed description of the authorization tier definition.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the authorization tier definition expires.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the authorization tier definition becomes effective.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique, system-generated 18-character primary key identifier.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified.

### TierType

- **Field API Name:** `TierType__c`
- **Data Type:** TEXT
- **Description:** The tier that determines the scope of an authorized representative's permissions.
