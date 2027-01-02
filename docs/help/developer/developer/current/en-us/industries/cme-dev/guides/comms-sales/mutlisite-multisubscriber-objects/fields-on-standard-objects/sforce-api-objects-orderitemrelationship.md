---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b699f1c8abb4e7efce9c824fb23ad522b2862f0fd68db077fea1fd68ceb785
title: OrderItemRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/fields-on-standard-objects/sforce-api-objects-orderitemrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-orderitemrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cec9f332fee24970d5f4ed52331ce57e76841b1ab61f2df717c520788e1acd6f
products:
  - Industry Solutions
---

# OrderItemRelationship

Describes a relationship between order products. This object is available in API version 68.0 and later.

Reserved for future usage information.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ProductRelationshipRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The product relationship rule associated with the order line item. This field is a relationship field.
-   **Relationship Name**: ProductRelationshipRule
-   **Refers To**: ProductRelationshipRule

### RelationshipAction

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The product relationship rule associated with the order line item.
-   **Possible values**:

    -   `Add`
    -   `Disconnect`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OrderItemRelationshipChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [OrderItemRelationshipFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OrderItemRelationshipHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [OrderItemRelationshipOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [OrderItemRelationshipShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

