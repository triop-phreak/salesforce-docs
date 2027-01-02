---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c04d698176b4d1845ad4f2ae639a8c739c415c2f99a89456f9fc7020bbefc3b6
title: Opportunity Split Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunitysplittypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitysplittypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e20acfc9ac6cca0f2a03699580fb8e4399ce502e58e8efc5c81319543528a86
products:
  - Data 360
---
# Opportunity Split Type DMO

## Object Properties

**Object API Name:** `ssot__OpportunitySplitType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsTotalValidated](#istotalvalidated)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [MasterLabelText](#masterlabeltext)
- [Name](#name)
- [SplitEntityEnumOrId](#splitentityenumorid)
- [SplitFieldEnumOrId](#splitfieldenumorid)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Describes the purpose of the split type, providing context to future developers.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Required.The unique name of the object in the API. In  managed packages, this field prevents naming conflicts on package  installations. With this field, a developer can change the object’s  name in a managed package and the changes are reflected in a  subscriber’s organization. Note: When creating large sets of data, always specify a unique DeveloperName for each record. If no DeveloperName is specified, performance slows down while Salesforce generates one for each record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OpportunitySplitType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Enables or disables the split type.

### IsTotalValidated

- **Field API Name:** `ssot__IsTotalValidated__c`
- **Data Type:** BOOLEAN
- **Description:** Iftrue, the split must total 100%. Iffalse, the split can total any percentage.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### MasterLabelText

- **Field API Name:** `ssot__MasterLabelText__c`
- **Data Type:** TEXT
- **Description:** Required. The user interface label for the split type. Maximum size is 255 characters.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Expected values of Opportunity Split Type include: Revenue Split and Overlay Split.

### SplitEntityEnumOrId

- **Field API Name:** `ssot__SplitEntityEnumOrId__c`
- **Data Type:** TEXT
- **Description:** The entity of this split type.

### SplitFieldEnumOrId

- **Field API Name:** `ssot__SplitFieldEnumOrId__c`
- **Data Type:** TEXT
- **Description:** Describes the amount related field on which sales representative can split up the Opportunity Amount.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.
