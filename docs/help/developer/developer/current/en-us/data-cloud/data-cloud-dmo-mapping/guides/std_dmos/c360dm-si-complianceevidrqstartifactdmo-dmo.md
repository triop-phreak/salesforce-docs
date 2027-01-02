---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fb94ba92ff2268f5f9d50f6df4c92aeacec97a207e2ae7acea7919846101d68
title: Compliance Evidence Request Artifact DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complianceevidrqstartifactdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceevidrqstartifactdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87400d881a62894db0ab33ce51384f6869104c79a78456430772d6a1acf8a960
products:
  - Data 360
---
# Compliance Evidence Request Artifact DMO

The relationship between a compliance evidence request and an evidence artifact.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ComplianceEvidenceRequestArtifact_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CmplEvidenceRequestId** has a FOREIGNKEY relationship with the [Compliance Evidence Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceevidencerequestdmo-dmo.md) `Id` field.
- **CmplEvidenceArtifactId** has a FOREIGNKEY relationship with the [Compliance Evidence Artifact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complianceevidenceartifactdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmplEvidenceArtifactId](#cmplevidenceartifactid)
- [CmplEvidenceRequestId](#cmplevidencerequestid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CmplEvidenceArtifactId](#kq_cmplevidenceartifactid)
- [KQ_CmplEvidenceRequestId](#kq_cmplevidencerequestid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmplEvidenceArtifactId

- **Field API Name:** `CmplEvidenceArtifactId__c`
- **Data Type:** TEXT
- **Description:** The evidence artifact linked to the compliance evidence request.

### CmplEvidenceRequestId

- **Field API Name:** `CmplEvidenceRequestId__c`
- **Data Type:** TEXT
- **Description:** The compliance evidence request to which this artifact is linked.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CmplEvidenceArtifactId

- **Field API Name:** `KQ_CmplEvidenceArtifactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CmplEvidenceArtifactId

### KQ_CmplEvidenceRequestId

- **Field API Name:** `KQ_CmplEvidenceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CmplEvidenceRequestId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
