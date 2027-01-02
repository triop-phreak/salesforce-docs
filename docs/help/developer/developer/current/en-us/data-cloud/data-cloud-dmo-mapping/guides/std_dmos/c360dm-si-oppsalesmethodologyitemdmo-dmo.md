---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5e27bd63a34a6c7e094ba5948678337cf059ef5afe3072d6645a539f5a29b90
title: Opp Sales Methodology Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-oppsalesmethodologyitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-oppsalesmethodologyitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8388918263edc87f4d37b6027b4e26762906e05c76ca9bbaf47f13990002ccdc
products:
  - Data 360
---
# Opp Sales Methodology Item DMO

This entity records the specific value or status for an individual step or criterion within a sales methodology, as applied to a particular sales opportunity.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OppSalesMethodologyItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OpportunitySalesMethodologyId** has a FOREIGNKEY relationship with the [Opportunity Sales Methodology DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitysalesmethodologydmo-dmo.md) `Id` field.
- **SalesMethodologyDefItemId** has a FOREIGNKEY relationship with the [Sales Methodology Def Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmethodologydefitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ItemValueBoolean](#itemvalueboolean)
- [ItemValueNumber](#itemvaluenumber)
- [ItemValueText](#itemvaluetext)
- [KQ_Id](#kq_id)
- [KQ_OpportunitySalesMethodologyId](#kq_opportunitysalesmethodologyid)
- [KQ_SalesMethodologyDefItemId](#kq_salesmethodologydefitemid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [NoteText](#notetext)
- [OpportunitySalesMethodologyId](#opportunitysalesmethodologyid)
- [SalesMethodologyDefItemId](#salesmethodologydefitemid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Unique identifier for the Opportunity Sales Methodology Item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemValueBoolean

- **Field API Name:** `ItemValueBoolean__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates the boolean value for this methodology item. It's used when the methodology definition item specifies a boolean input type such as a checkbox or yes/no choice. It stores true or false values for binary choices.

### ItemValueNumber

- **Field API Name:** `ItemValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numeric value for this methodology item. It's used when the methodology definition item specifies a numeric input type such as a slider or numeric input. Supports decimal values for precise scoring or measurement.

### ItemValueText

- **Field API Name:** `ItemValueText__c`
- **Data Type:** TEXT
- **Description:** The text value for this methodology item. It's used when the methodology definition item specifies a text-based input type such as picklist or text input.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OpportunitySalesMethodologyId

- **Field API Name:** `KQ_OpportunitySalesMethodologyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunitySalesMethodologyId

### KQ_SalesMethodologyDefItemId

- **Field API Name:** `KQ_SalesMethodologyDefItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesMethodologyDefItemId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified.

### NoteText

- **Field API Name:** `NoteText__c`
- **Data Type:** TEXT
- **Description:** Rich text that provides additional context or details about this methodology item value. It allows users to add explanations, justifications, or supporting information for the item value.

### OpportunitySalesMethodologyId

- **Field API Name:** `OpportunitySalesMethodologyId__c`
- **Data Type:** TEXT
- **Description:** Master-detail relationship to the Opportunity Sales Methodology entity. It links this item to its parent sales methodology instance and forms part of the business key.

### SalesMethodologyDefItemId

- **Field API Name:** `SalesMethodologyDefItemId__c`
- **Data Type:** TEXT
- **Description:** Foreign key reference to the Sales Methodology Definition Item entity. It links this value to the methodology definition item that specifies the input type and constraints, and forms part of the business key.
