---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e23a0c5f90062614b1001da66100bbe85b4504efacb67b4ed345517b2cecea72
title: BuyerAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyeraccount.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyeraccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a764dbe33dbbe1b1542ca644415aaaa2a53160d42a57480066c82e83c0076ef0
products:
  - Salesforce Platform
---

# BuyerAccount

Represents an account that is enabled as a buyer for Lightning B2B Commerce.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The BuyerAccount object is available only if the B2B Commerce license is enabled.

## Fields

### AvailableCredit

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of credit available to a buyer account.

This is a calculated field.

### BuyerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the buyer account.

This is a relationship field.
- **Relationship name:** Buyer
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

  **note:** This field is unique within your organization.

### BuyerStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Status of the buyer account.

The default value is 'Pending'.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive
  - **On Hold** — On Hold
  - **Pending** — Pending

### CommerceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of commerce that the buyer account is conducting, using the Commerce app.

The default value is 'Buyer'.
- **Possible values:**
  - **Buyer** — Buyer
  - **Reseller** — Reseller
  - **Seller** — Seller

### CreditLimit

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The limit of credit available to the buyer account.

### CreditStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type or status of the buyer account's credit ranking.

The default value is 'Good Credit'.
- **Possible values:**
  - **Bad Credit** — Bad Credit
  - **Delinquent** — Delinquent
  - **Good Credit** — Good Credit
  - **On Hold** — On Hold

### CurrentBalance

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The balance carried by the buyer account.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the buyer account is active (`true`) or not (`false`).

The default value is 'false'.
- **Default value:** false

### MaximumOrderLimit

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The maximum number of orders that can be placed by the buyer account.

### MinimumOrderLimit

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The minimum number of orders that can be placed by the buyer account.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the buyer account.

### PayerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the buyer account payer.

This is a relationship field.
- **Relationship name:** Payer
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### SendToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of account that an order is sent to.

This is a relationship field.
- **Relationship name:** SendTo
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyerAccountFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [BuyerAccountHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BuyerAccountShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

