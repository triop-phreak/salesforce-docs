---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87a9fd4bfb2cb8a5a95f2dc92207bc2669f3177ee0edbac5adbf779e5608369
title: QuoteLineRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/fields-on-standard-objects/sforce-api-objects-quotelinerelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-quotelinerelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0be47da8c990b6086735630c2e4252ee68a92742f9d00f8635141e1c2b88bfc
products:
  - Industry Solutions
---

# QuoteLineRelationship

Describes the relationship between quote line items, such as items in a bundle. This object is available in API version 68.0 and later.

Reserved for future usage information.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProductRelationshipRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Specifies the relationship action for the quote line item relationship record. This field is a relationship field.
-   **Relationship Name**: ProductRelationshipRule
-   **Refers To**: ProductRelationshipRule

### RelationshipAction

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The product relationship rule associated with the quote line item relationship.
-   **Possible values**:

    -   `Add`
    -   `Disconnect`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [QuoteLineRelationshipChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [QuoteLineRelationshipFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [QuoteLineRelationshipHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [QuoteLineRelationshipOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [QuoteLineRelationshipShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

