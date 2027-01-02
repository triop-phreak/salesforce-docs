---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13a8211b9014a399fb31c82a425d7a4339f00e43ca575d27b76b77904276547a
title: Product Guidance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productguidancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productguidancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc3c415f9b7671da6bde0fe7438985f2920a089c047899e23e98504f75a87b55
products:
  - Data 360
---
# Product Guidance DMO

## Object Properties

**Object API Name:** `ssot__ProductGuidance__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentText](#contenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [GroupName](#groupname)
- [GroupSequenceNumber](#groupsequencenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsReactionSelectionHidden](#isreactionselectionhidden)
- [KQ_Id](#kq_id)
- [KQ_ProductReferenceRecordId](#kq_productreferencerecordid)
- [Name](#name)
- [PriorityNumber](#prioritynumber)
- [ProductReferenceObject](#productreferenceobject)
- [ProductReferenceRecordId](#productreferencerecordid)
- [ReactionsText](#reactionstext)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentText

- **Field API Name:** `ssot__ContentText__c`
- **Data Type:** TEXT
- **Description:** Required. The text content for the content of the product guidance. Maximum size is 255 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date for which the guidance is no longer available.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date from which the guidance is available.

### GroupName

- **Field API Name:** `ssot__GroupName__c`
- **Data Type:** TEXT
- **Description:** Group name for grouping messages. This may be used in the user interface to display grouped messages together, such as in visit.

### GroupSequenceNumber

- **Field API Name:** `ssot__GroupSequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in which a group is displayed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductGuidance record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the product guidance is active.

### IsReactionSelectionHidden

- **Field API Name:** `ssot__IsReactionSelectionHidden__c`
- **Data Type:** BOOLEAN
- **Description:** Whether reaction capture must be disabled.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductReferenceRecordId

- **Field API Name:** `KQ_ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductReferenceRecordId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the product guidance record.

### PriorityNumber

- **Field API Name:** `ssot__PriorityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the default priority order of product messages.

### ProductReferenceObject

- **Field API Name:** `ssot__ProductReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Product Reference Record.

### ProductReferenceRecordId

- **Field API Name:** `ssot__ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated product.

### ReactionsText

- **Field API Name:** `ssot__ReactionsText__c`
- **Data Type:** TEXT
- **Description:** List of custom reactions that can be captured by end users, separated by semicolon.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Type that identifies if the record is used a Message, Objective, or Other.
