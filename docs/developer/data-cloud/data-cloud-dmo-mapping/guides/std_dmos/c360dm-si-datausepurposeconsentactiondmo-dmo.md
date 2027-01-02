---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3dec8054313515d1fefd1286c821ddf4901b6f46ca9c0ff7bd9c37e95a9b8e9
title: Data Use Purpose Consent Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-datausepurposeconsentactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposeconsentactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc09529140f0eab8b83423664352a2a9338fafe396b5ee897f72d59fef889bb4
products:
  - Data 360
---
# Data Use Purpose Consent Action DMO

Consent Action (Why consent is granted) and Data Use Purpose (What will be done with the data) have a many-to-many relationship. For example the 'sharing' Privacy Action applies to both Billing and Service (level 3) values of Data Use Purpose.

## Object Properties

**Object API Name:** `ssot__DataUsePurposeConsentAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DataUsePurposeId** has a FOREIGNKEY relationship with the [Data Use Purpose DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConsentActionId](#consentactionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUsePurposeId](#datausepurposeid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DataUsePurposeId](#kq_datausepurposeid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConsentActionId

- **Field API Name:** `ssot__ConsentActionId__c`
- **Data Type:** TEXT
- **Description:** What the user is asked for permission to do with their data. Examples include Data Collection (of events), Tracking (of web and email activity), and Sharing data with 3rd parties.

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
- **Description:** Required. This is a One to One (1:1) relationship field. DataUsePurposeConsentActions is the relationship name and Data Use Purpose is the referenced object. Maximum size is 36 characters.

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
- **Description:** Required. A unique, system-generated identifier for this DataUsePurposeConsentAction record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DataUsePurposeId

- **Field API Name:** `KQ_DataUsePurposeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DataUsePurposeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
