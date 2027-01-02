---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ea02541885758d7a4f442aae47e718d479e504c04869dabe575eba78d7d0fc5
title: Claim Supporting Information DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimsupportinginformationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimsupportinginformationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01c98517934db90c11fbd84b18abed7e0db0648a4e4219db2d98b019649012fa
products:
  - Data 360
---
# Claim Supporting Information DMO

## Object Properties

**Object API Name:** `ssot__ClaimSupportingInformation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InformationCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **InformationCategoryCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ClaimItemId** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [ClaimItemId](#claimitemid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InformationCategoryCodeId](#informationcategorycodeid)
- [InformationCodeId](#informationcodeid)
- [InformationIdentifier](#informationidentifier)
- [InformationSubCategory](#informationsubcategory)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_ClaimItemId](#kq_claimitemid)
- [KQ_Id](#kq_id)
- [KQ_InformationCategoryCodeId](#kq_informationcategorycodeid)
- [KQ_InformationCodeId](#kq_informationcodeid)
- [ReasonType](#reasontype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** The parent claim id for the record.

### ClaimItemId

- **Field API Name:** `ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** The claim item this supporting info is linked to.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date when or period to which this information refers.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date when or period to which this information refers.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimSupportingInformation record. Maximum size is 15 characters.

### InformationCategoryCodeId

- **Field API Name:** `ssot__InformationCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** The general category code of supporting reference. For example, Exception, Accident, Employment, Onset.

### InformationCodeId

- **Field API Name:** `ssot__InformationCodeId__c`
- **Data Type:** TEXT
- **Description:** The system and code pertaining to the specific information regarding special conditions relating to the setting, treatment or patient for which care is sought.

### InformationIdentifier

- **Field API Name:** `ssot__InformationIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier for additional data or information such as document, image, resource.

### InformationSubCategory

- **Field API Name:** `InformationSubCategory__c`
- **Data Type:** TEXT
- **Description:** The subcategory of the supporting information type.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_ClaimItemId

- **Field API Name:** `KQ_ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InformationCategoryCodeId

- **Field API Name:** `KQ_InformationCategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InformationCategoryCodeId

### KQ_InformationCodeId

- **Field API Name:** `KQ_InformationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InformationCodeId

### ReasonType

- **Field API Name:** `ssot__ReasonType__c`
- **Data Type:** TEXT
- **Description:** The reason in the situation where a reason code is required in addition to the content.
