---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a5c55e0eb8e85e29477100b29423df092ab47b326760b3c088b59ed51ace888
title: Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7632e45a3446bed387dea65fef95c5418f0681a14c611416d97edc7472d87170
products:
  - Data 360
---
# Party DMO

## Object Properties

**Object API Name:** `ssot__Party__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [BorrowerRating](#borrowerrating)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreditRating](#creditrating)
- [CreditScoreNumber](#creditscorenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HouseholdId](#householdid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LifetimeAssetValueAmount](#lifetimeassetvalueamount)
- [NoMergeReason](#nomergereason)
- [OrganizationId](#organizationid)
- [PartyType](#partytype)

### BorrowerRating

- **Field API Name:** `ssot__BorrowerRating__c`
- **Data Type:** TEXT
- **Description:** Rating of this Party's borrowing history. For example, Excellent, Moderate, Poor, Limited to No History.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreditRating

- **Field API Name:** `ssot__CreditRating__c`
- **Data Type:** TEXT
- **Description:** Assessment of creditworthiness of a Party. For example, Excellent, Good, Fair, Poor.

### CreditScoreNumber

- **Field API Name:** `ssot__CreditScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numerical rating of borrower's creditworthiness.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HouseholdId

- **Field API Name:** `ssot__HouseholdId__c`
- **Data Type:** TEXT
- **Description:** Reference to the household record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key of a Party.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The subtype of Party that exists if the Party represents a person.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LifetimeAssetValueAmount

- **Field API Name:** `ssot__LifetimeAssetValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Individual's lifetime net asset value to your financial institution.

### NoMergeReason

- **Field API Name:** `ssot__NoMergeReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the no merge.

### OrganizationId

- **Field API Name:** `ssot__OrganizationId__c`
- **Data Type:** TEXT
- **Description:** Likelihood that the opportunity closes, stated as a percentage.

### PartyType

- **Field API Name:** `ssot__PartyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the party type.
