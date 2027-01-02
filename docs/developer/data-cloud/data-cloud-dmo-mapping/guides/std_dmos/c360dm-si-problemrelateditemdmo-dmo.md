---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3131cdab218a66610e493e33542034f5fb32fa96d475fafcbba8c7d93e954da2
title: Problem Related Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-problemrelateditemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemrelateditemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a477e8064733807fdb0c295504f74a040fd8e29041fba13b4b3d3e071c064c5
products:
  - Data 360
---
# Problem Related Item DMO

## Object Properties

**Object API Name:** `ssot__ProblemRelatedItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProblemId** has a FOREIGNKEY relationship with the [Problem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-problemdmo-dmo.md) `Id` field.
- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProblemId](#kq_problemid)
- [KQ_RelatedReferenceId](#kq_relatedreferenceid)
- [ProblemId](#problemid)
- [ProblemItemImpact](#problemitemimpact)
- [ProblemItemImpactType](#problemitemimpacttype)
- [ProblemRelatedItemNumber](#problemrelateditemnumber)
- [RelatedReferenceId](#relatedreferenceid)
- [RelatedReferenceObject](#relatedreferenceobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** A description of the problem as it relates to the item. Maximum size is 255 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProblemRelatedItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProblemId

- **Field API Name:** `KQ_ProblemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProblemId

### KQ_RelatedReferenceId

- **Field API Name:** `KQ_RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedReferenceId

### ProblemId

- **Field API Name:** `ssot__ProblemId__c`
- **Data Type:** TEXT
- **Description:** The Problem ID that’s related to the Asset.

### ProblemItemImpact

- **Field API Name:** `ssot__ProblemItemImpact__c`
- **Data Type:** TEXT
- **Description:** The related item’s impact on the problem. Possible values are: - High - Low - Medium The default value is High.

### ProblemItemImpactType

- **Field API Name:** `ssot__ProblemItemImpactType__c`
- **Data Type:** TEXT
- **Description:** The effect of the problem-related item on business operations. Possible values are: - Business-Blocking - Not Business-Blocking - Partially Business-Blocking The default value is Business-Blocking. Maximum size is 15 characters.

### ProblemRelatedItemNumber

- **Field API Name:** `ssot__ProblemRelatedItemNumber__c`
- **Data Type:** TEXT
- **Description:** The auto-generated ID of the problem-related item.

### RelatedReferenceId

- **Field API Name:** `ssot__RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** The Asset ID that’s linked to the Problem. This field is a relationship field. Maximum size is 15 characters.

### RelatedReferenceObject

- **Field API Name:** `ssot__RelatedReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The linked reference object name. For example, Asset, Product.
