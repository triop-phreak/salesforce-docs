---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25bd0b037a6176ebbcef60a42ca86c6653af3885d66f4e0c2813dfa9a699b741
title: Contact Encounter DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactencounterdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactencounterdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 852f27dac2e8ce36748073c7133620f714710f2b4e9ba0f79843a6a3a36d16ff
products:
  - Data 360
---
# Contact Encounter DMO

## Object Properties

**Object API Name:** `ssot__ContactEncounter__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiseaseInvestigationId](#diseaseinvestigationid)
- [ExposureSourceDescription](#exposuresourcedescription)
- [ExposureSourceType](#exposuresourcetype)
- [ExposureType](#exposuretype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiseaseInvestigationId

- **Field API Name:** `ssot__DiseaseInvestigationId__c`
- **Data Type:** TEXT
- **Description:** The disease investigation associated with the contact encounter.

### ExposureSourceDescription

- **Field API Name:** `ssot__ExposureSourceDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the exposure source.

### ExposureSourceType

- **Field API Name:** `ssot__ExposureSourceType__c`
- **Data Type:** TEXT
- **Description:** The source of the exposure.

### ExposureType

- **Field API Name:** `ssot__ExposureType__c`
- **Data Type:** TEXT
- **Description:** The type of disease exposure the patient encountered. Possible values include: Ingestion, Inhalation, Direct Contact.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactEncounter record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name used to identify the encounter.
