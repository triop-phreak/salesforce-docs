---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9cf76eff1cc9b26eb5a1afcdfa965f9e6c30546d322b25c6de0e4ff6e472698
title: Auth Tier Data Use Purpose DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authtierdatausepurposedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authtierdatausepurposedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e10ec2cae202b6f4a4d19fc063958f4a161a39a3d9d32a8e5463ab8939b714a
products:
  - Data 360
---
# Auth Tier Data Use Purpose DMO

Specifies the data use purposes associated with an authorization tier that govern consent intake for authorized representatives and primary applicants.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AuthTierDataUsePurpose_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AuthorizationTierDefinitionId** has a FOREIGNKEY relationship with the [Authorization Tier Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationtierdefinitiondmo-dmo.md) `Id` field.
- **DataUsePurposeId** has a FOREIGNKEY relationship with the [Data Use Purpose DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.md) `Id` field.


## Fields

- [AuthorizationTierDefinitionId](#authorizationtierdefinitionid)
- [AuthTierDataUsePurposeName](#authtierdatausepurposename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataSubjectType](#datasubjecttype)
- [DataUsePurposeId](#datausepurposeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)

### AuthorizationTierDefinitionId

- **Field API Name:** `AuthorizationTierDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The authorization tier definition associated with the data use purpose.

### AuthTierDataUsePurposeName

- **Field API Name:** `AuthTierDataUsePurposeName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name formatted as ATRDUP-{000000}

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

### DataSubjectType

- **Field API Name:** `DataSubjectType__c`
- **Data Type:** TEXT
- **Description:** The subject of the record, such as the primary applicant or the authorized representative.

### DataUsePurposeId

- **Field API Name:** `DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** The data use purpose linked to this authorization tier.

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
