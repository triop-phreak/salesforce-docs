---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc77f967f65f32b505d12070ac736f30220f6e135d3a1dd65d74a474becd76c
title: AppExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appextension.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f68b81594d16206e8c99910602dc0c8e70dd405b86ff7bd67010c4a927a87008
products:
  - Salesforce Platform
---

# AppExtension

Represents a connection between the Field Service mobile app and another app, typically for passing record data to the Salesforce mobile app or other apps.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AppExtensionLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label in the UI for the app extension.

### AppExtensionName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the app extension.

### FieldServiceMobileSettingsId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of a set of field service mobile settings.
- **Relationship name:** FieldServiceMobileSettings
- **Relationship type:** masterdetail
- **Refers to:** [FieldServiceMobileSettings](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldservicemobilesettings.html)

### InstallationUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The URL that takes the user to the app install location, such as the App Store or Google Play.

### LaunchValue

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A value directing the Field Service app to the appropriate app extension. The Launch Value can be a static URL or a dynamic value that you can represent with certain tokens. These tokens pass field information from the record that the user is currently viewing. The basic format for these tokens is based on the field names; for example: **{!$Name}**.

### ScopedToObjectTypes

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the types of records from which the app extension can be activated. Scoping an app extension to an object lets users activate the app extension from records of the specified type. For example, to scope to both work orders and service appointments you would use the value `WorkOrder,ServiceAppointment`.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A picklist of types of app extensions: iOS, Android, Flow, and Lightning Apps

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AppExtensionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

