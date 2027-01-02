---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5723e5ae5bacd99515695a685d5bdae2e2c14443032799242e0f3b6635d48cff
title: Household DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-householddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-householddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26a8cc68669b3749739de6d1cb97d0f6bf3eba1849785a4295e4ae650a713e3e
products:
  - Data 360
---
# Household DMO

## Object Properties

**Object API Name:** `ssot__Household__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HouseholdCategory](#householdcategory)
- [HouseholdIncome](#householdincome)
- [HouseholdSize](#householdsize)
- [HousingType](#housingtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [Name](#name)
- [PartyId](#partyid)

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

### HouseholdCategory

- **Field API Name:** `ssot__HouseholdCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the household Possible values are:  - Extended Family  - Meals together  - Staying under same roof.

### HouseholdIncome

- **Field API Name:** `ssot__HouseholdIncome__c`
- **Data Type:** DOUBLE
- **Description:** Total income of the household.

### HouseholdSize

- **Field API Name:** `ssot__HouseholdSize__c`
- **Data Type:** DOUBLE
- **Description:** Size of the household.

### HousingType

- **Field API Name:** `HousingType__c`
- **Data Type:** TEXT
- **Description:** Specifies the housing type of the Household. Examples include home or government-assisted housing.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Household record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** What is the name of the household.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Party record.
