---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71da7934ea59de8a9d03ba5f0aca3e8d14174f0dc19b34a5f368f5aaeb2843a5
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-actionplantemplateversion-kam.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-actionplantemplateversion-kam.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a10bfd5b140af43c33a322a6cc8dfe47fc1a831e00996fb4981064594d919d36
products:
  - Life Sciences
---

# ActionPlanTemplateVersion

Life Sciences Cloud fields extend the standard ActionPlanTemplateVersion object to represent a version of an action plan template.

The ActionPlanTemplateVersion object and its fields are used by the Key Account Management and the Provider Engagement Compliance feature areas. This topic only lists the fields used in Key Account Management. To learn about the fields that are used in Provider Engagement Compliance, see the ActionPlanTemplateVersion object documentation in the Provider Engagement Compliance section.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the action plan template this version represents.

  This field is a relationship field.

- **Relationship Name**: ActionPlanTemplate
- **Relationship Type**: Master-detail
- **Refers To**: ActionPlanTemplate (the master object)

### ActivationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: The date and time when this version becomes active.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the action plan template version.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the action plan template version.
- **Possible values**:

  - `Draft`
  - `Final`—Published
  - `Obsolete`
  - `ReadOnly`

### Version

- **Type**: int
- **Properties**: Create, Defaulted on create, Filter, Group, Sort
- **Description**: The index number of this action plan template version.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionPlanTemplateVersionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

**See Also**

- [_Object Reference for the Salesforce Platform_: ActionPlanTemplateVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actionplantemplateversion.htm)
