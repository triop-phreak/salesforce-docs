---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10349b6f13345c7dcf93fd7d807a4c5f4a2e38c0f9b370d11ce9e917743a994d
title: EntitlementContact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-entitlementcontact.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlementcontact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d076b7dbff155fbbde1862272f3aa58c986331d18097bbad80689f45fa0f4141
products:
  - Salesforce Platform
---
# EntitlementContact

Represents a Contact eligible to receive customer support via an Entitlement.

## Version

Introduced in API version 18.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Fields

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Contact associated with the entitlement.
- **Relationship name:** Contact
- **Relationship type:** masterdetail
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the Entitlement associated with the entitlement contact.
- **Relationship name:** Entitlement
- **Relationship type:** masterdetail
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Required. Autonumber identifier for the Entitlement Contact junction record.

## Usage

Use to query and manage entitlement contacts.

