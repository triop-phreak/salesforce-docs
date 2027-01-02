---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa123316964f463047d2a984b0714be5c155f10abf0b2133e81119ce52d5a1f
title: PushUpgradeCustomization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pushupgradecustomization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pushupgradecustomization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d4f3ad4ab1ec48bee71d7837c7dd1f1c38879f4cd9494c64dbc58016c70ce16
products:
  - Salesforce Platform
---
# PushUpgradeCustomization

Customized push upgrades allow a package subscriber to block push upgrades to their org. Package developers control which subscribers can opt into customized push upgrades. Each push upgrade customization maps to a specific package and to a specific subscriber org.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustomUpgradeType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of push upgrade customization.

The default value is `None`.
- **Possible values:**
  - **BlockedBySubscriber** — BlockedBySubscriber — Blocked By Subscriber
  - **None** — None (default)
- **Default value:** None

### ExpirationDays

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The number of days that a subscriber is allowed to block push upgrades.

Enter `-1` to set customized push upgrades to never expire.

The default value is `null`.
- **Default value:** null

### HasRestrictionEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the subscriber org has blocked push upgrades.

The default value is `false`.
- **Default value:** false

### IsCustomUpgradeAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the package developer has allowed a subscriber to opt into customized push upgrades.

The default value is `false`.
- **Default value:** false

### IsRestrictionOverridden

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether customized push upgrades have been overridden by Salesforce Customer Support for the subscriber org.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Push Upgrade Customization.

### PackageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Package
- **Relationship type:** relationship
- **Refers to:** AllPackage

### PushUpgradeBlockInitiatedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The date that `IsCustomUpgradeAllowed` was set to `true`.

### SubscriberOrgId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** SubscriberOrg
- **Relationship type:** relationship
- **Refers to:** AllOrganization

