---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64fe50adbf76bcfb7dabb2c30e10e2a8c3b48d5da6919d03ea17d76e2530dbb1
title: ResourcePreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-resourcepreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ef3ae74e952ea6fc9a9220f80cb3e2ce1802fb5d7153cc2be72a21380bbd327
products:
  - Salesforce Platform
---
# ResourcePreference

Represents an account’s preference for a specified service resource on field service work.

Resource preferences indicate which service resources can be assigned to field service work. You can designate service resources as preferred, required, or excluded on specific accounts, assets, locations, work orders, or work order line items. Work orders inherit their associated account’s resource preferences.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### PreferenceType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Resource preference type. Values include:

- Preferred: Indicates that the customer would like their field service work assigned to the resource.
- Required: Indicates that the resource must be assigned to the customer’s field service work.
- Excluded: Indicates that the customer doesn’t want their field service work assigned to the resource.

Resource preferences serve more as a suggestion than a requirement. You can still assign a service appointment to any resource regardless of the related work order’s resource preferences.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The work order or account with the resource preference.

This field is a polymorphic relationship.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### ResourcePreferenceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the resource preference.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The service resource that is preferred, required, or excluded.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ResourcePreferenceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [ResourcePreferenceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ResourcePreferenceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

