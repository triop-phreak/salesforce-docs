---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db261a6d34d569ae3e8e8d058d41b9951eed3cea1dd141101f667231fc6daa6
title: AccountRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4c1b9d88735b77961aa9123625c3a0695b04f331bb54ac2486f9c5877a51f72
products:
  - Salesforce Platform
---

# AccountRelationship

Represents a relationship of a given type between two accounts.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In Digital Experience Settings, turn on the Enable Account Relationships org preference, which is off by default.

## Fields

### AccountFromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the account that gains access to data from `AccountTo`.
- **Relationship name:** AccountFrom
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the account sharing data with `AccountFrom`.
- **Relationship name:** AccountTo
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the account relationship.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The relationship type. All account relationship sharing rules of that type are to this account relationship.

Standard values are:

- System Integrator
- Agency
- Advertiser
- Reseller
- Distributor
- Developer
- Broker
- Lender
- Institution
- Contractor
- Dealer
- Consultant
- Client
- Vendor
- Agent
- Retailer
- SubContractor
- Supplier

Picklist items can be updated with your own values.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountRelationshipFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [AccountRelationshipHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AccountRelationshipOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AccountRelationshipShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

