---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5418bfd46deba1fd36cbc4702bd31fcb38c475ff47e5638b827c7f20d4491cc8
title: Ai Gateway Req Obj Rec DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aigatewayreqobjrecdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqobjrecdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3109bc291f200c4d15c0ca15c3c7f4f395b508e692599e8852cb575ebe64eeef
products:
  - Data 360
---
# Ai Gateway Req Obj Rec DMO

Represents record-level references from a Gateway Request or Feedback.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AiGatewayReqObjRec_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiFeedbackId](#aifeedbackid)
- [AiGatewayRequestId](#aigatewayrequestid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RecordId](#recordid)
- [RecordLabelName](#recordlabelname)
- [RecordLinkText](#recordlinktext)
- [RecordTypeName](#recordtypename)
- [ReqMetadataText](#reqmetadatatext)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiFeedbackId

- **Field API Name:** `AiFeedbackId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AiGatewayRequestId

- **Field API Name:** `AiGatewayRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### ExternalRecordId

- **Field API Name:** `ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ExternalSourceId__c`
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

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RecordId

- **Field API Name:** `RecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RecordLabelName

- **Field API Name:** `RecordLabelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the record label name.

### RecordLinkText

- **Field API Name:** `RecordLinkText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the record link text.

### RecordTypeName

- **Field API Name:** `RecordTypeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the record type name.

### ReqMetadataText

- **Field API Name:** `ReqMetadataText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the req metadata text.
