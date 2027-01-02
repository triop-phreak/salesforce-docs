---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 714a1683840401e52b81e9890e8a3e1583650ed582741b56142da469b1412131
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c87ec7012ec7991035d247a5d4125e23fc62d6e7cb271a01302d98bbfe139b6c
products:
  - Sales Cloud
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The level of access allowed.
-   **Possible values**:

    -   `All` (owner)
    -   `Edit` (read/write)
    -   `Read` (read only)

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the parent record.

### RowCause

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Reason that the sharing entry exists.

### UserOrGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the user or group that has been given access to the object.

## Object That Follows This Model

This object follows the standard pattern for associated share objects.

-   [AccountLeadTime](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-accountleadtime.md)
-   [TransitTime](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-transittime.md)
-   [PartnerStagedData](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-partnerstageddata.md)
-   [PartnerUnsoldInventory](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-partnerunsoldinventory.md)
-   [PtnrInvRecon](https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvrecon.md)

