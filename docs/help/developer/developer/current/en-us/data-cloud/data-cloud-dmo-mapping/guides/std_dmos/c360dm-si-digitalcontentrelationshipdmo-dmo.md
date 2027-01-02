---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 319925fdd8860f5c53774bae4d57474437c8636835543fec523687ae8c288b67
title: Digital Content Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-digitalcontentrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d8583e620ca586d38237f5702dbe7adbcb07c85dd4e0c41db11eee555c693cb
products:
  - Data 360
---
# Digital Content Relationship DMO

The Digital Content Relationship DMO represents the relationship between 2 digital content items, not including media assets. For example, a marketing email references a landing page through a call to action button with both content items managed independently in a CMS workspace.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DigitalContentRelationship_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **RelatedDigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentId](#digitalcontentid)
- [DigitalContentRelationshipType](#digitalcontentrelationshiptype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_Id](#kq_id)
- [KQ_RelatedDigitalContentId](#kq_relateddigitalcontentid)
- [RelatedDigitalContentId](#relateddigitalcontentid)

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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedDigitalContentId

- **Field API Name:** `KQ_RelatedDigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedDigitalContentId

### RelatedDigitalContentId

- **Field API Name:** `RelatedDigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
