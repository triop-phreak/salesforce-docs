---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ee3f71f6b57cf948161f5eb456b3a924fc195b811e20966326b047466fdd547
title: Attribute Value DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attributevaluedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attributevaluedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ac8861391a45c7c99f630f8ef494c44e88c5cf4e5f2378399145af095b7474
products:
  - Data 360
---
# Attribute Value DMO

Represents the run-time value of a custom attribute for a related entity record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttributeValue_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AttributeDefinitionId** has a FOREIGNKEY relationship with the [Attribute Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attributedefinitiondmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.
- **WebStoreId** has a FOREIGNKEY relationship with the [Web Store DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoredmo-dmo.md) `Id` field.


## Fields

- [AttributeDefinitionId](#attributedefinitionid)
- [AttributeValueText](#attributevaluetext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AttributeDefinitionId](#kq_attributedefinitionid)
- [KQ_Id](#kq_id)
- [KQ_LocaleId](#kq_localeid)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [KQ_WebStoreId](#kq_webstoreid)
- [LocaleId](#localeid)
- [RelatedObject](#relatedobject)
- [RelatedRecordId](#relatedrecordid)
- [WebStoreId](#webstoreid)

### AttributeDefinitionId

- **Field API Name:** `AttributeDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AttributeValueText

- **Field API Name:** `AttributeValueText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the attribute value text.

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

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AttributeDefinitionId

- **Field API Name:** `KQ_AttributeDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttributeDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocaleId

- **Field API Name:** `KQ_LocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocaleId

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### KQ_WebStoreId

- **Field API Name:** `KQ_WebStoreId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WebStoreId

### LocaleId

- **Field API Name:** `LocaleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedObject

- **Field API Name:** `RelatedObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related object.

### RelatedRecordId

- **Field API Name:** `RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WebStoreId

- **Field API Name:** `WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
