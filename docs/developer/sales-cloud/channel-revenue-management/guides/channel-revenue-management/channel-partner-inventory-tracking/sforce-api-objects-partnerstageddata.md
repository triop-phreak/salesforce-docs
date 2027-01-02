---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23f9fa8474041c18188baea5eabb92b86dcfc7d944ae51287809bdf7f8dcf6be
title: PartnerStagedData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/sforce-api-objects-partnerstageddata.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-partnerstageddata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41eece4c5556ff7a0074064b642ed06695564487966d04ddfc0f4eef13dae877
products:
  - Sales Cloud
---

# PartnerStagedData

Represents data from partners, such as point of sale and reported inventory data, stored for further processing before being used in downstream processes such as inventory tracking, inventory reconciliation, and ship and debit claim validation. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account ID of the partner that shares the data.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### AccountName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account name of the partner that shares the data.

### ActivityDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The activity date for the partner staged data record, such as a transaction date or an inventory reported as of date.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the currency ISO code for the currency fields.
-   **Default value**: `USD`
-   **Possible values**:

    -   `INR`—Indian Rupee
    -   `KWD`—Kuwaiti Dinar
    -   `USD`—U.S. Dollar

### ExternalRecordIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier for the partner staged data record in an external system.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location ID that's associated with the partner staged data record.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### LocationName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location name that's associated with the partner staged data record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the partner staged data record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The name of the location that's associated with the partner staged data record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product ID associated with the partner staged data record.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProductName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the product that's associated with the partner staged data record.

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The quantity of the product in a sale transaction or an inventory report.

### ResalePrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price at which a partner sells a product to a customer.

### SalePrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price at which a manufacturer sells a product to a partner.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Specifies the status of the partner staged data record.
-   **Default value**: `New`
-   **Possible values**:

    -   `Failed`
    -   `New`
    -   `Processed`

### StatusMessage

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A message with the details of the partner stage data record's status.

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The type of the partner staged data record.
-   **Default value**: `SaleDocument`
-   **Possible values**:

    -   `PartnerReportedInventoryDocument`
    -   `PointOfSaleDocument`
    -   `PointOfSaleReturnDocument`
    -   `SaleDocument`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The usage type of the partner staged data record.
-   **Default value**: `ChannelRevenueManagement`
-   **Possible values**:

    -   `ChannelRevenueManagement`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartnerStagedDataHistory](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PartnerStagedDataOwnerSharingRule](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [PartnerStagedDataShare](https://developer.salesforce.com/docs/sales/channel-revenue-management/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

