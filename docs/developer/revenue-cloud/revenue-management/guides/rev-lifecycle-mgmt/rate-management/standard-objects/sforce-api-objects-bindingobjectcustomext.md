---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5951210684a46af583c613904909a05f0326fc0e214b70c7a56cded73a34bd9
title: BindingObjectCustomExt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/standard-objects/sforce-api-objects-bindingobjectcustomext.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-bindingobjectcustomext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8a0e2537516ecd31a29487fd73e214054f7ebda92c890d6d37c68445e17732
products:
  - Revenue Cloud
---

# BindingObjectCustomExt

Represents the external or custom target object that's bound to the entitlements granted with the sellable product. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

-   This object is available in Revenue Management when Rate Management is enabled.

-   Users with any Rate Management permission set (Admin, Manager, Designtime, Runtime) can view records. Only Admins can create, edit, and delete records.


## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the binding custom object record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the product usage grant.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

