---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d9ddb4101e4f306f9c188b46b9d80f5d01ea56e27f99d0bf32276c2af2648ad
title: ActionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplanitem-kam.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplanitem-kam.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74b9c06ae90ff8e9b1d880fb9ecb6534b9cf287915b197babb68e8be1ca1cb0d
products:
  - Life Sciences
---

# ActionPlanItem

Life Sciences Cloud fields extend the standard ActionPlanItem object to represent the instance of an action plan item.

The ActionPlanItem object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Key Account Management. To learn about the fields that are used in Provider Engagement Compliance, see the ActionPlanItem object documentation in the Provider Engagement Compliance section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionPlanItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

**See Also**

- [_Object Reference for the Salesforce Platform_: ActionPlanItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplanitem.htm)
