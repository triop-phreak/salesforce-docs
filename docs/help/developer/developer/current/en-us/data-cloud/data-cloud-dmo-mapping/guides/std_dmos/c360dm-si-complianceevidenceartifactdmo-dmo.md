---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b4e84187b9e2f5253c069a93235925d4b813ca54104c117b554d0294051c449
title: Compliance Evidence Artifact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceevidenceartifactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceevidenceartifactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e98c3f913383cf2acb239a0aca32e425ed8a8c54cb9a3fd77970a17a9dcf694
products:
  - Data 360
---
# Compliance Evidence Artifact DMO

The compliance evidence artifact record.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceEvidenceArtifact_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [ArtifactName](#artifactname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Classification](#classification)
- [CollectionMethod](#collectionmethod)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Status](#status)
- [ValidTillDate](#validtilldate)

### ArtifactName

- **Field API Name:** `ArtifactName__c`
- **Data Type:** TEXT
- **Description:** The name of the compliance evidence artifact.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Classification

- **Field API Name:** `Classification__c`
- **Data Type:** TEXT
- **Description:** The classification method of the compliance evidence artifact such as Public, Internal, Confidential, and Restricted.

### CollectionMethod

- **Field API Name:** `CollectionMethod__c`
- **Data Type:** TEXT
- **Description:** The collection method of the compliance evidence artifact such as Manual Upload, API Connector, and Email.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** The comments related to the compliance evidence artifact.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The detailed description of the compliance evidence artifact.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the compliance evidence artifact such as Verified and In Progress.

### ValidTillDate

- **Field API Name:** `ValidTillDate__c`
- **Data Type:** DATEONLY
- **Description:** The date till which the compliance evidence artifact is valid.
