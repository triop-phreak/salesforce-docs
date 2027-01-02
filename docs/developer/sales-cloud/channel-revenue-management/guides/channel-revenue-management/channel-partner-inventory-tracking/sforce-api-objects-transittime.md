---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62fe61f63b817aff3af23649fdfb3a2d897df01b5e4eedc22581bc51e9f7614
title: TransitTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-transittime.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-transittime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fe6fd8744143858f5953ae1a61d7625bbd92c604543df1d475aea8be84d902b
products:
  - Sales Cloud
---

# TransitTime

Represents the expected duration for a movement between locations. The business specifies the transit time required for inventory to move between two locations.  This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DestinationLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The location to which inventory is shipped.

    This field is a relationship field.

-   **Relationship Name**: DestinationLocation
-   **Refers To**: Location

### Duration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The estimated time taken for the inventory to move from the source location to the destination location.

### DurationType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies how the duration is measured.
-   **Default value**: `Days`
-   **Possible values**:

    -   `Days`
    -   `Months`
    -   `Weeks`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the transit time record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the transit time record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SourceLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The location from which inventory is shipped.

    This field is a relationship field.

-   **Relationship Name**: SourceLocation
-   **Refers To**: Location

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the status of the transit time record.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the process, feature, or application that uses the record.
-   **Default value**: `ChannelPartnerInventory`
-   **Possible values**:

    -   `ChannelPartnerInventory`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TransitTimeHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [TransitTimeOwnerSharingRule](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [TransitTimeShare](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

