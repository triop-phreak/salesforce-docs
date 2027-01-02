---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bc16c4c944d49db835646fd1412d17ab06b8d7c4569254ea97b2e1ffe398b6d
title: Person Trait DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-persontraitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-persontraitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b603a20fc06c86fd402b141dd62c2c6ea8922750faa477a8fcae994b123efc35
products:
  - Data 360
---
# Person Trait DMO

Represents the traits of a person.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PersonTrait_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ArchivedDate](#archiveddate)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [PersonTraitName](#persontraitname)
- [Source](#source)
- [StartDate](#startdate)
- [Type](#type)

### ArchivedDate

- **Field API Name:** `ArchivedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the person trait was archived.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the person trait. Example values include Career, Academic, Wellbeing, Engagement

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the person trait.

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
- **Description:** The description of the person trait.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the person trait is active (true) or not (false).

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PersonTraitName

- **Field API Name:** `PersonTraitName__c`
- **Data Type:** TEXT
- **Description:** Name of the Person Trait

### Source

- **Field API Name:** `Source__c`
- **Data Type:** TEXT
- **Description:** Specifies the information source of the person trait. Example values include Self Reported, System Determined, Advisor Reported

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Specifies the start date of the person trait.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the person trait. Example values include Strength, Challenge, Opportunity
