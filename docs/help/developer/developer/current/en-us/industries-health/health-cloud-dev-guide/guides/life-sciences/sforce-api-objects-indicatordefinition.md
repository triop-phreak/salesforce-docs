---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6311af55a5ad31706e28ef0815c6fe92b7c838dea67dd08f935a97f2172039d4
title: IndicatorDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-indicatordefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-indicatordefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 094db3a05adb7b101614ca1a522b1a1f18b8fa9b7ed93a85f04319df8830b965
products:
  - Life Sciences
---

# IndicatorDefinition

Represents information about the indicator assignment and the process of measuring and calculating the indicator results. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products where the Health Cloud Foundation (for Health Cloud) or Health Cloud Starter (for Life Sciences Cloud), and Patient Program Outcome Management permission sets are assigned to users.

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the indicator definition.

### FlowDefinitionApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the flow definition associated with the indicator definition. This field is available from API version 60.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when a user last referenced this indicator definition.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when a user last viewed this indicator definition.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the indicator definition.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns the outcome. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the status of the indicator definition.
-   **Possible values**:

    -   `Active`
    -   `Canceled`
    -   `Completed`
    -   `Planned`

### UnitOfMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unit of measure for the target, baseline, and result values that are associated with this indicator definition. This field is a relationship field.
-   **Relationship Name**: UnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IndicatorDefinitionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [IndicatorDefinitionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [IndicatorDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [IndicatorDefinitionShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

