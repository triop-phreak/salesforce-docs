---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef3e9a7c9562294f8699fb5498f59ada7e778206ebc38d44f852eb71d22854f0
title: CallDisposition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calldisposition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calldisposition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b133aab0b40caa58e8d27afe709f29eab17605f767fe2cd3b78e25b75e154ef4
products:
  - Salesforce Platform
---

# CallDisposition

Represents a call result value that sales reps select when logging a call.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### Disposition

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The result of a phone call, such as whether a call was connected or the rep left a voicemail.

### DispositionCategoryId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The related call outcome that is used in reports and branching criteria for cadences.

