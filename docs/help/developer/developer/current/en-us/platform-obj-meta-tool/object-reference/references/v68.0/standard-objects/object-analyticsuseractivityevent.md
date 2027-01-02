---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f00d74e152fcc3f5af822abc5afc7d5201dd0575957f0a6fb239c5692d1fa92d
title: AnalyticsUserActivityEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticsuseractivityevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsuseractivityevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd4c034ae87ee80c3bb1b4620e10c2697e8e17425e7091cdb697c77d39cf0532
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

