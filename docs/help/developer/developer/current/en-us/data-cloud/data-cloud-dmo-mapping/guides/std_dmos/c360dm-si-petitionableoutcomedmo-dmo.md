---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e17955e0666c79de751337a119b336aad437e3b12d78f5282fc8025708af73
title: Petitionable Outcome DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-petitionableoutcomedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-petitionableoutcomedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42e16e00c0d36daee6f802d250f8e5769cb75471ca49d6360702026015eca498
products:
  - Data 360
---
# Petitionable Outcome DMO

Represents information about the outcome of a petition.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PetitionableOutcome_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [PetitionableOutcomeName](#petitionableoutcomename)
- [RelatedObjectId](#relatedobjectid)
- [RelatedObjectName](#relatedobjectname)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PetitionableOutcomeName

- **Field API Name:** `PetitionableOutcomeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Petitionable Outcome

### RelatedObjectId

- **Field API Name:** `RelatedObjectId__c`
- **Data Type:** TEXT
- **Description:** The object related to the Petitionable Outcome.

### RelatedObjectName

- **Field API Name:** `RelatedObjectName__c`
- **Data Type:** TEXT
- **Description:** The object of the object related to the Petitionable Outcome.
