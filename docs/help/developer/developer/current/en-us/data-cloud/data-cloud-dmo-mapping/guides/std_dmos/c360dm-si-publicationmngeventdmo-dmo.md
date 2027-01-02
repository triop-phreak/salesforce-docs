---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32d0caf9e00979ddeb8541875cfbc471c12206d1400aa582387874663c4cc3bc
title: Publication Mng Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationmngeventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationmngeventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 442dbf946e29cf58d378b64836390a03243c5312c92eb64ff6472929dbd00b95
products:
  - Data 360
---
# Publication Mng Event DMO

Represents a junction between a publication and a managed event, such as a conference or congress where the work is presented.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationMngEventDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.
- **ManagedEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventId](#kq_managedeventid)
- [KQ_PublicationId](#kq_publicationid)
- [ManagedEventId](#managedeventid)
- [PublicationId](#publicationid)
- [PublicationMngEventName](#publicationmngeventname)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ManagedEventId

- **Field API Name:** `std__KQ_ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationId

- **Field API Name:** `std__KQ_PublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ManagedEventId

- **Field API Name:** `std__ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event associated with the publication managed event.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication associated with the publication managed event.

### PublicationMngEventName

- **Field API Name:** `std__PublicationMngEventName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication managed event.
