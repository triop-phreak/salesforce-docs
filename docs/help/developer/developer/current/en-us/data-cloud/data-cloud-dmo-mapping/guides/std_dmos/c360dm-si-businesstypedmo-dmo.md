---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 254e555d1930456162a998a1b0f7f261d5afee3d8e17f029967458baf81d3123
title: Business Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businesstypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11a2337c09ab316d85413c37e2034566416c5d50460dfb8b242c5d482b0c2ed0
products:
  - Data 360
---
# Business Type DMO

## Object Properties

**Object API Name:** `ssot__BusinessType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [ActivityCodeText](#activitycodetext)
- [AuthorizationActivityType](#authorizationactivitytype)
- [BusinessIndustryType](#businessindustrytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)

### ActivityCodeText

- **Field API Name:** `ssot__ActivityCodeText__c`
- **Data Type:** TEXT
- **Description:** A code identifying the principal business activity of a business or individual.

### AuthorizationActivityType

- **Field API Name:** `ssot__AuthorizationActivityType__c`
- **Data Type:** TEXT
- **Description:** Represents what kind of authorization is required, is it to run a business or an independent occupation.

### BusinessIndustryType

- **Field API Name:** `ssot__BusinessIndustryType__c`
- **Data Type:** TEXT
- **Description:** The type of the business industry. For example, Healthcare, Retail, Law, Food and Beverages.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Business Type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BusinessType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Business Type.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The BusinessType's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.
