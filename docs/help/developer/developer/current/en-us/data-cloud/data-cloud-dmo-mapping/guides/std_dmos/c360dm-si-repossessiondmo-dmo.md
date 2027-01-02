---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49b94ed5a6c621d0546f599ada6c956f7b25aa6c74179f63b42383dd48bd4b40
title: Repossession DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 449576cc3b14ce31a77c1fc5525b465053450cb3520759277b86eb07c7c87189
products:
  - Data 360
---
# Repossession DMO

The parent repossession case, including stage, purpose type, approval status, and start and end dates. Auto-numbered REPO-{000000000}.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Repossession_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedItemId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **RelatedItemId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **CollectionPlanId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.
- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ApprovalStatus](#approvalstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectionPlanId](#collectionplanid)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FinancialAccountId](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PurposeType](#purposetype)
- [RelatedItemId](#relateditemid)
- [RelatedItemObject](#relateditemobject)
- [RepossessionName](#repossessionname)
- [Stage](#stage)
- [StartDate](#startdate)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The customer account associated with the repossession.

### ApprovalStatus

- **Field API Name:** `ApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the repossession is approved and allowed to proceed.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectionPlanId

- **Field API Name:** `CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** The collection plan record associated with the repossession.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the repossession record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the repossession record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the repossession case was closed, either through asset recovery, customer redemption, or account write-off.

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** The specific lending or lease account associated with the repossession.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### PurposeType

- **Field API Name:** `PurposeType__c`
- **Data Type:** TEXT
- **Description:** The purpose of the initiated repossession process, such as lease expiry, delinquency, or lapsed insurance coverage.

### RelatedItemId

- **Field API Name:** `RelatedItemId__c`
- **Data Type:** TEXT
- **Description:** The related item associated with the repossession which can be either a collection plan or a financial account record, establishing a relationship with the repossession record.

### RelatedItemObject

- **Field API Name:** `RelatedItemObject__c`
- **Data Type:** TEXT
- **Description:** Stores the type of entity referenced by Related Item Id, such as CollectionPlan or FinancialAccount.

### RepossessionName

- **Field API Name:** `RepossessionName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession (autonumber format REPO-{000000000}).

### Stage

- **Field API Name:** `Stage__c`
- **Data Type:** TEXT
- **Description:** The current stage of the repossession, tracking the lifecycle from initial assignment to final asset disposition.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the repossession process was officially initiated.
