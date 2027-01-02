---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e19f4ab62994903b1def2eeeb9a8c2d9178933b4af5f5878ecd79c5e8d7a329
title: Ai Gateway Req Obj Rec Ctn DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aigatewayreqobjrecctndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqobjrecctndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d787a1e832400bd4602081c9e2987eed7a7193dcf944e709cf2014e80631756
products:
  - Data 360
---
# Ai Gateway Req Obj Rec Ctn DMO

Represents citations that reference the Gateway Request Object Record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AiGatewayReqObjRecCtn_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AiGatewayReqObjRecId** has a FOREIGNKEY relationship with the [Ai Gateway Req Obj Rec DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aigatewayreqobjrecdmo-dmo.md) `Id` field.


## Fields

- [AiApplicationFeatureName](#aiapplicationfeaturename)
- [AiGatewayReqObjRecId](#aigatewayreqobjrecid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CitationText](#citationtext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AiGatewayReqObjRecId](#kq_aigatewayreqobjrecid)
- [KQ_Id](#kq_id)

### AiApplicationFeatureName

- **Field API Name:** `AiApplicationFeatureName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ai application feature name.

### AiGatewayReqObjRecId

- **Field API Name:** `AiGatewayReqObjRecId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CitationText

- **Field API Name:** `CitationText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the citation text.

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

### KQ_AiGatewayReqObjRecId

- **Field API Name:** `KQ_AiGatewayReqObjRecId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AiGatewayReqObjRecId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
