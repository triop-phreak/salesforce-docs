---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed8caa1dbf38f215b2a000cfc10d836200659c683b087b623ed600e19c8111bb
title: Incident Related Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-incidentrelateditemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-incidentrelateditemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c53d9b196139339b3b7daf9b29278845ac498e5a1221e8a8b54796eb9fb1c969
products:
  - Data 360
---
# Incident Related Item DMO

## Object Properties

**Object API Name:** `ssot__IncidentRelatedItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IncidentId](#incidentid)
- [IncidentItemImpact](#incidentitemimpact)
- [IncidentItemImpactType](#incidentitemimpacttype)
- [IncidentRelatedItemNumber](#incidentrelateditemnumber)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelatedReferenceId](#kq_relatedreferenceid)
- [RelatedReferenceId](#relatedreferenceid)
- [RelatedReferenceObject](#relatedreferenceobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** A description of the incident as it relates to the item. Maximum size is 255 characters.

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
- **Description:** Required. A unique, system-generated identifier for this IncidentRelatedItem record. Maximum size is 15 characters.

### IncidentId

- **Field API Name:** `ssot__IncidentId__c`
- **Data Type:** TEXT
- **Description:** The Incident ID that's linked to the Asset.

### IncidentItemImpact

- **Field API Name:** `ssot__IncidentItemImpact__c`
- **Data Type:** TEXT
- **Description:** The related item’s impact on the incident. Possible values are: - High - Low - Medium The default value is High.

### IncidentItemImpactType

- **Field API Name:** `ssot__IncidentItemImpactType__c`
- **Data Type:** TEXT
- **Description:** The effect of the related item on business operations. Possible values are: - Business-Blocking - Not Business-Blocking - Partially Business-Blocking The default value is Business-Blocking. Maximum size is 15 characters.

### IncidentRelatedItemNumber

- **Field API Name:** `ssot__IncidentRelatedItemNumber__c`
- **Data Type:** TEXT
- **Description:** The auto-generated ID of the incident-related item.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A unique, system-generated identifier for this record.

### RelatedReferenceObject

- **Field API Name:** `ssot__RelatedReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related reference object.
