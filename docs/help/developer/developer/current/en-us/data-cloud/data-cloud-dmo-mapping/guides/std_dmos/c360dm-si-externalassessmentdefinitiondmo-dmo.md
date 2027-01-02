---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3964d2794a7bb5aecede639c38880686533e45cebf7d8cb4f6ed8ad2a6bfbbf
title: External Assessment Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-externalassessmentdefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-externalassessmentdefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb54fabc59dd71792400ce37023a5cc9f2b5d40ed28c9b755b78ff1fdd38669f
products:
  - Data 360
---
# External Assessment Definition DMO

## Object Properties

**Object API Name:** `ssot__ExternalAssessmentDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssessmentContentVersion](#assessmentcontentversion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CustomAssessmentDisclaimerText](#customassessmentdisclaimertext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalAssessmentCategory](#externalassessmentcategory)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCustomAssessment](#iscustomassessment)
- [KQ_Id](#kq_id)
- [Name](#name)

### AssessmentContentVersion

- **Field API Name:** `ssot__AssessmentContentVersion__c`
- **Data Type:** TEXT
- **Description:** The version number of the external assessment's content.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CustomAssessmentDisclaimerText

- **Field API Name:** `ssot__CustomAssessmentDisclaimerText__c`
- **Data Type:** TEXT
- **Description:** A disclaimer for custom assessments sent by the external API.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalAssessmentCategory

- **Field API Name:** `ssot__ExternalAssessmentCategory__c`
- **Data Type:** TEXT
- **Description:** The guideline category the external assessment belongs to. For example, CCG: Chronic Care Guidelines/TC: Transition of Care.

### ExternalIdentifier

- **Field API Name:** `ssot__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the external assessment.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ExternalAssessmentDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCustomAssessment

- **Field API Name:** `ssot__IsCustomAssessment__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the external assessment is a custom assessment authored by the user (true) or an out-of-the-box assessment (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the external assessment definition.
