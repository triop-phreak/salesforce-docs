---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aeeb45388af83ad434fd1e30e037d419905c56e576d4f5050fdb2df1b294337
title: AssetRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/mutlisite-multisubscriber-objects/fields-on-standard-objects/sforce-api-objects-assetrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-assetrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8944aa161fee222c6056f8af550e0d1325578e9bc1f9c865ca85e99070710c7
products:
  - Industry Solutions
---

# AssetRelationship

Represents a non-hierarchical relationship between assets due to an asset modification; for example, a replacement, upgrade, or other circumstance. This object is available in API version 68.0 and later.

Reserved for future usage information.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProductRelationshipRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The product relationship rule associated with the asset. This field is a relationship field.
-   **Relationship Name**: ProductRelationshipRule
-   **Refers To**: ProductRelationshipRule

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AssetRelationshipChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [AssetRelationshipFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AssetRelationshipHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AssetRelationshipOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AssetRelationshipShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

