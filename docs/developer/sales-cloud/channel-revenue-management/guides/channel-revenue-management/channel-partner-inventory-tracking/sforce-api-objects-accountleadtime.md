---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0855991536ac9b72a34e7381beec22457f4980cb9dc7c4e0ba8906755dca2eb7
title: AccountLeadTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-accountleadtime.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-accountleadtime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 310d97ab09a1798e0c1833d7670c57d65953d9978b8c45f8bd2a66259862d8a7
products:
  - Sales Cloud
---

# AccountLeadTime

Represents the estimated lead time for an account for a specific activity type. The business specifies this value to indicate the time needed to complete the activity. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Represents the account associated with this specific lead time record.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### Duration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The time taken for the inventory to be shipped from the source to the destination.

### DurationType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies how the duration is measured.
-   **Default value**: `Days`
-   **Possible values**:

    -   `Days`
    -   `Months`
    -   `Weeks`

### LeadTimeType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the purpose of the lead time, such as transit, service, or fulfillment, for this record.
-   **Default value**: `Transit`
-   **Possible values**:

    -   `Service`
    -   `Transit`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the account lead time record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the account lead time record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the status of the record.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountLeadTimeHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [AccountLeadTimeOwnerSharingRule](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [AccountLeadTimeShare](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

