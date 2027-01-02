---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5beb63fb804cecad90c8c02bb4a59b69abcfb5abdd6a8ee0c41492d4002f52b
title: SubscriberPackageVersionUninstallRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-subscriberpackageversionuninstallrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-subscriberpackageversionuninstallrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 319c4b6c0ae147be00b460e5d027c385e155696a9da011b8e1497b2dbc974a23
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

