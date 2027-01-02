---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9595c8a66495436db39cbd061e43ebbb1ddcebe6aa0923cbb113d21269ad356
title: Bnft Auth Tier Def DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bnftauthtierdefdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bnftauthtierdefdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a688b8c6de6648f1ad49864c32a296d5e0e11873ad1336c4b45374906bd7d8
products:
  - Data 360
---
# Bnft Auth Tier Def DMO

Defines the purpose of an authorization tier definition in the context of a specific benefit.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BnftAuthTierDef_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **AuthorizationTierDefinitionId** has a FOREIGNKEY relationship with the [Authorization Tier Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationtierdefinitiondmo-dmo.md) `Id` field.


## Fields

- [AuthorizationTierDefinitionId](#authorizationtierdefinitionid)
- [BenefitAuthTierDefName](#benefitauthtierdefname)
- [BenefitId](#benefitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)

### AuthorizationTierDefinitionId

- **Field API Name:** `AuthorizationTierDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The authorization tier definition associated with the benefit record.

### BenefitAuthTierDefName

- **Field API Name:** `BenefitAuthTierDefName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name formatted as BATD-{000000}

### BenefitId

- **Field API Name:** `BenefitId__c`
- **Data Type:** TEXT
- **Description:** The benefit associated with this authorization tier definition.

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
- **Description:** A detailed description of the benefit authorization tier definition.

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
