---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4101c461ea78c62dd847370658b0c2d9a77dda115f896068b35898c23ecff633
title: SubscriberPackageVersionUninstallRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-subscriberpackageversionuninstallrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversionuninstallrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a23050e8a7bfa2575d23514809981909b5fbe97ffd9d943b6ded15b8970ff85f
products:
  - Salesforce Platform
---
# SubscriberPackageVersionUninstallRequest

Represents a request to uninstall a Package2Version (second-generation package version).

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `POST`, `Query`

## Fields

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 41.0
- **Description:** The status of the uninstall.
- **Possible values:**
  - **Queued** — Queued
  - **InProgress** — In Progress
  - **Success** — Success
  - **Error** — Error

### SubscriberPackageVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the subscriber Package2 version to uninstall. The ID starts with the string `04t`.
- **Relationship name:** SubscriberPackageVersion
- **Relationship type:** relationship
- **Refers to:** [SubscriberPackageVersion](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversion.html)

