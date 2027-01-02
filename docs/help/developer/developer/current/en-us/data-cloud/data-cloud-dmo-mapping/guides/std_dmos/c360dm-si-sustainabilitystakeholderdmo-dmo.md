---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae1cecb31d6152bae9e84343f5fa9080a582db4d9b25fbea1a972301099f37d4
title: Sustainability Stakeholder DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilitystakeholderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitystakeholderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19128f06f869056463b1e76f4563f689e9ec9e8f17c5b2a28df32a8cdf7f391b
products:
  - Data 360
---
# Sustainability Stakeholder DMO

Represents the stakeholder for sustainability data, such as stakeholders for environmental, social, and governance data.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustainabilityStakeholder_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Vehicle Asset Emissions Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicleassetemissionssourcedmo-dmo.md) `Id` field.
- **ReferenceObjectId** has a FOREIGNKEY relationship with the [Stationary Asset Environmental Source DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stationaryassetenvsourcedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasSalesforceLoginInd](#hassalesforceloginind)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceObjectId](#kq_referenceobjectid)
- [ReferenceObjectId](#referenceobjectid)
- [RoleCd](#rolecd)
- [RoleDescription](#roledescription)
- [SustainabilityStakeholderName](#sustainabilitystakeholdername)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact or user associated with the stakeholder.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasSalesforceLoginInd

- **Field API Name:** `HasSalesforceLoginInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the stakeholder has a Salesforce login.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the sustainability stakeholder record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceObjectId

- **Field API Name:** `KQ_ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceObjectId

### ReferenceObjectId

- **Field API Name:** `ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** The environmental, social, and governance (ESG) record that the stakeholder is associated with.

### RoleCd

- **Field API Name:** `RoleCd__c`
- **Data Type:** TEXT
- **Description:** The role of the stakeholder, such as data collector for electricity, waste, or water.

### RoleDescription

- **Field API Name:** `RoleDescription__c`
- **Data Type:** TEXT
- **Description:** A description of the stakeholder's role.

### SustainabilityStakeholderName

- **Field API Name:** `SustainabilityStakeholderName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability stakeholder record.
