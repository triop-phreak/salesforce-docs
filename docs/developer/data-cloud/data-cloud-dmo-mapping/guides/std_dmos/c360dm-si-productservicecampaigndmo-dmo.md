---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8520573e09761c70697dd41f330f96dda37c300ea6f4ffdb82276600d4532dec
title: Product Service Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productservicecampaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8352e2224fbe286fbf5d50dce0a98a13240e134d96620542c5fb5baad56c80b4
products:
  - Data 360
---
# Product Service Campaign DMO

## Object Properties

**Object API Name:** `ssot__ProductServiceCampaign__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProductId](#kq_productid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [Name](#name)
- [OwnerId](#ownerid)
- [ProductId](#productid)
- [ProductServiceCampaignPriority](#productservicecampaignpriority)
- [ProductServiceCampaignStatus](#productservicecampaignstatus)
- [ProductServiceCampaignType](#productservicecampaigntype)
- [ProductServiceCmpnStatusCategory](#productservicecmpnstatuscategory)
- [StartDate](#startdate)
- [WorkTypeId](#worktypeid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Description of the product service campaign.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the product service campaign ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductServiceCampaign record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name for the Product Service Campaign.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign’s owner. By default, the product service campaign owner is the user who created the product service campaign record. The UI label is Product Service Campaign Owner.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### ProductServiceCampaignPriority

- **Field API Name:** `ssot__ProductServiceCampaignPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of product service capmpaign. For example, High, Medium, Low.

### ProductServiceCampaignStatus

- **Field API Name:** `ssot__ProductServiceCampaignStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the product service campaign item: New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.

### ProductServiceCampaignType

- **Field API Name:** `ssot__ProductServiceCampaignType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product service campaign type.

### ProductServiceCmpnStatusCategory

- **Field API Name:** `ssot__ProductServiceCmpnStatusCategory__c`
- **Data Type:** TEXT
- **Description:** The status category of the product service campaign: For example,New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the product service campaign starts.

### WorkTypeId

- **Field API Name:** `ssot__WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** The work type associated with the product service campaign. A customer uses this field as a guide when setting work type for work orders for the product service campaign. Examples include Duration, Duration Type, and required skills.
