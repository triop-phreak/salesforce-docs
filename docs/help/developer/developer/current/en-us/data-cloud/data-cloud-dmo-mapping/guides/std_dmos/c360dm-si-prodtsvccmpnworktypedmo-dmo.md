---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec2fd5f80b39cb49ed7f7e4bd7949214e068b7ffdf264abd96bf5f0046287096
title: Prodt Svc Cmpn Work Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prodtsvccmpnworktypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prodtsvccmpnworktypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcc33799e8efd373615c534478645959f5fe19701591da263bef8d9f56ae7d7b
products:
  - Data 360
---
# Prodt Svc Cmpn Work Type DMO

Represents information about the eligible work types that can be associated with a product service campaign. Helps to identify and track the work types related to the impacted items, facilitating efficient execution of the product service campaign.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProdtSvcCmpnWorkType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductServiceCampaignId** has a FOREIGNKEY relationship with the [Product Service Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaigndmo-dmo.md) `Id` field.
- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductServiceCampaignId](#kq_productservicecampaignid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [ProdtSvcCmpnWorkTypeName](#prodtsvccmpnworktypename)
- [ProductServiceCampaignId](#productservicecampaignid)
- [WorkTypeId](#worktypeid)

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductServiceCampaignId

- **Field API Name:** `KQ_ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductServiceCampaignId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### ProdtSvcCmpnWorkTypeName

- **Field API Name:** `ProdtSvcCmpnWorkTypeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Product Service Campaign Work Type.

### ProductServiceCampaignId

- **Field API Name:** `ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** The Product Service Campaign associated with the Product Service Campaign Work Type record.

### WorkTypeId

- **Field API Name:** `WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** The Work type associated with the Product Service Campaign Work Type record.
