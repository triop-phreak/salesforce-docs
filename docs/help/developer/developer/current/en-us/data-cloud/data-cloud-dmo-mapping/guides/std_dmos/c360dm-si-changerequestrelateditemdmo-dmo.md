---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cd5e4c348066103681f5550b841ab0db451a1769fa9f67f24be240da93d2e8b
title: Change Request Related Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-changerequestrelateditemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestrelateditemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1123fc7c43972b5f1b3fb3942315316773c8bed74a36a61e6122f05fa358b2cd
products:
  - Data 360
---
# Change Request Related Item DMO

## Object Properties

**Object API Name:** `ssot__ChangeRequestRelatedItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **ChangeRequestId** has a FOREIGNKEY relationship with the [Change Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-changerequestdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeRequestId](#changerequestid)
- [ChangeRequestItemImpact](#changerequestitemimpact)
- [ChangeRequestRelatedItemNumber](#changerequestrelateditemnumber)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChangeRequestId](#kq_changerequestid)
- [KQ_Id](#kq_id)
- [KQ_RelatedReferenceId](#kq_relatedreferenceid)
- [RelatedReferenceId](#relatedreferenceid)
- [RelatedReferenceObject](#relatedreferenceobject)
- [RelationshipTypeName](#relationshiptypename)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeRequestId

- **Field API Name:** `ssot__ChangeRequestId__c`
- **Data Type:** TEXT
- **Description:** The ChangeRequest ID that’s linked to the Asset.

### ChangeRequestItemImpact

- **Field API Name:** `ssot__ChangeRequestItemImpact__c`
- **Data Type:** TEXT
- **Description:** The related item's impact on the change request. Possible values are: - High - Low - Medium The default value is High.

### ChangeRequestRelatedItemNumber

- **Field API Name:** `ssot__ChangeRequestRelatedItemNumber__c`
- **Data Type:** TEXT
- **Description:** The auto-generated ID of the item that's related to the change request.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** A description of the change request as it relates to the item. Maximum size is 255 characters.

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
- **Description:** Required. A unique, system-generated identifier for this ChangeRequestRelatedItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChangeRequestId

- **Field API Name:** `KQ_ChangeRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChangeRequestId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedReferenceId

- **Field API Name:** `KQ_RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedReferenceId

### RelatedReferenceId

- **Field API Name:** `ssot__RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** The Asset ID that’s linked to the ChangeRequest. This field is a relationship field. Maximum size is 15 characters.

### RelatedReferenceObject

- **Field API Name:** `ssot__RelatedReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The linked reference object name, such as Asset or Product.

### RelationshipTypeName

- **Field API Name:** `ssot__RelationshipTypeName__c`
- **Data Type:** TEXT
- **Description:** The relation between the ChangeRequest and the Asset records. Possible values are: - Broke Item - Fixed Item The default value is Broke Item. Maximum size is 255 characters.
