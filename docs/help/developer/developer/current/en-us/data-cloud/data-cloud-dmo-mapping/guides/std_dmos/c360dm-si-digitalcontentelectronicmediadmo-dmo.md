---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65e644538c4d46b24e7d324a7f123e39b22049f1aeeda94fbda4fb4056ba9a2b
title: Digital Content Electronic Media DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-digitalcontentelectronicmediadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentelectronicmediadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 298f8e8830cc4aafcc0118b7c7d31e9d73932b7b7a9cc8486c9229f2e6cdd6e6
products:
  - Data 360
---
# Digital Content Electronic Media DMO

The Digital Content Electronic Media DMO represents the relationship between digital content and any media assets it references. For example, a landing page references a hero image and a background video stored as media assets. A marketing email can reference the same hero image to maintain consistent branding across channels.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DigitalContentElectronicMedia_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **ElectronicMediaId** has a FOREIGNKEY relationship with the [Electronic Media DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electronicmediadmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [DigitalContentRelationshipType](#digitalcontentrelationshiptype)
- [ElectronicMediaId](#electronicmediaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_ElectronicMediaId](#kq_electronicmediaid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentId

- **Field API Name:** `DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentRelationshipType

- **Field API Name:** `DigitalContentRelationshipType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the digital content relationship type.

### ElectronicMediaId

- **Field API Name:** `ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_ElectronicMediaId

- **Field API Name:** `KQ_ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectronicMediaId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
