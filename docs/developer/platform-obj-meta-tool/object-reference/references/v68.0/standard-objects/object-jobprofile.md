---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4e204005da558e80719f5336efa34d55b4f57070dc7e45c6bb1948760a347ec
title: JobProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-jobprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6236beef96f8b9fcc00b7568df8bbb697b92f11b63a9cef3fb86cba562bfd9d1
products:
  - Salesforce Platform
---
# JobProfile

Represents a job profile used for shift scheduling.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service or Workforce Engagement must be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the job profile.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [JobProfileFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [JobProfileHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [JobProfileOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [JobProfileShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

