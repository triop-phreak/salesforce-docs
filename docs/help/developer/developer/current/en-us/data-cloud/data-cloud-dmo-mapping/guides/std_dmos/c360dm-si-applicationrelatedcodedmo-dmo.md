---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6faa781110e9d2c7464ebead483fdbeb889cbf131095dae58cca1d3e4cc0a31e
title: Application Related Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationrelatedcodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationrelatedcodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57096685f53336004222d55e358462bec048f33dae6b818b41d8340330a3afdb
products:
  - Data 360
---
# Application Related Code DMO

Represents a junction between an application form and a code to indicate an application decision or outcome.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ApplicationRelatedCode_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedCodeId** has a FOREIGNKEY relationship with the [Business License Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesslicensecodesetdmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_Id](#kq_id)
- [KQ_RelatedCodeId](#kq_relatedcodeid)
- [RelatedCodeId](#relatedcodeid)
- [RelatedCodeName](#relatedcodename)
- [RelatedCodeObject](#relatedcodeobject)

### ApplicationId

- **Field API Name:** `ApplicationId__c`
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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedCodeId

- **Field API Name:** `KQ_RelatedCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCodeId

### RelatedCodeId

- **Field API Name:** `RelatedCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedCodeName

- **Field API Name:** `RelatedCodeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related code name.

### RelatedCodeObject

- **Field API Name:** `RelatedCodeObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related code object.
