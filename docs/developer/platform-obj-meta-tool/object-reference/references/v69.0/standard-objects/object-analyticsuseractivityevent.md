---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfb1d39ca39935fa313c717fb946a08625efecd7ac6cbb325d1684fe1a1bbebf
title: AnalyticsUserActivityEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsuseractivityevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsuseractivityevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 229b25d44b1a8c73bef6e3f61a57bee0bab9c9984a26b7b24b0253a5cecd3aea
products:
  - Salesforce Platform
---

# AnalyticsUserActivityEvent

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AssetAttributes

- **Type:** textarea
- **Properties:** Nillable

### EventTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Analytics User Activity Event.

### OperationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### OrganizationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### ServiceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### User

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

