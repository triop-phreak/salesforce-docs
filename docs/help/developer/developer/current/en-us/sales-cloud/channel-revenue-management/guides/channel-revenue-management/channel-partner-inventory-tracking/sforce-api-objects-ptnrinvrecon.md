---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31068f03e663e025b05c2c9696abef8fa444821fde52e7ca811e0da0f8800ef8
title: PtnrInvRecon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-ptnrinvrecon.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-ptnrinvrecon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e88f743eef0202f914f025e42bb9ce34aa3e9596657299048ff751ca9a1c2c7
products:
  - Sales Cloud
---

# PtnrInvRecon

Represents the reconciliation of a partner's reported inventory with the partner's calculated unsold inventory on a specific date. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The account ID of the partner whose inventory is reconciled.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the currency ISO code for the currency fields.
-   **Default value**: `USD`
-   **Possible values**:

    -   `INR`—Indian Rupee
    -   `KWD`—Kuwaiti Dinar
    -   `USD`—U.S. Dollar

### ExecutionReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A reference number in an execution process, such as a data processing engine definition, that's used to match the partner inventory reconciliation with its related partner inventory item reconciliations.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partner inventory reconciliation record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or group that owns the partner inventory reconciliation record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReportedAsOfDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required. The date as of which the partner reported their inventory.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the partner inventory reconciliation.
-   **Possible values**:

    -   `Closed`
    -   `In Progress`Kuwaiti Dinar
    -   `New`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PtnrInvReconHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PtnrInvReconOwnerSharingRule](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [PtnrInvReconShare](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

