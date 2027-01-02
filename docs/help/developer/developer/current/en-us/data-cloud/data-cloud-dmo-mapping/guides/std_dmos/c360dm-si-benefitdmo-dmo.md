---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8268c189f62aa17180aa307b8a450eb3e93cb356a62eeb92411b9de8851725b5
title: Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9bd7fb8c3c21699ba8b5de3e51d2bbf1a44386e14ae41025d78c3e2ce460771
products:
  - Data 360
---
# Benefit DMO

## Object Properties

**Object API Name:** `ssot__Benefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AwardDisplayGroupName](#awarddisplaygroupname)
- [BenefitStatus](#benefitstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [FundingSource](#fundingsource)
- [FundName](#fundname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [LearnerFinancialAidType](#learnerfinancialaidtype)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [StartDateTime](#startdatetime)

### AwardDisplayGroupName

- **Field API Name:** `AwardDisplayGroupName__c`
- **Data Type:** TEXT
- **Description:** A text field to allow customers to indicate how to group the awards in the Financial Aid Application. Examples: Grants And Scholarships, Loans, Workstudy.

### BenefitStatus

- **Field API Name:** `ssot__BenefitStatus__c`
- **Data Type:** TEXT
- **Description:** Benefit Status values include: Active, Inactive.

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
- **Description:** Description of a Benefit.

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date until when the benefit is valid.

### FundingSource

- **Field API Name:** `FundingSource__c`
- **Data Type:** TEXT
- **Description:** The source of the funding for the benefit assignment.

### FundName

- **Field API Name:** `FundName__c`
- **Data Type:** TEXT
- **Description:** The name of the fund that's associated with the benefit assignment.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Benefit record. Maximum size is 36 characters.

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

### LearnerFinancialAidType

- **Field API Name:** `LearnerFinancialAidType__c`
- **Data Type:** TEXT
- **Description:** The type of the learner financial aid benefit.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Benefit.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the benefit starts.
