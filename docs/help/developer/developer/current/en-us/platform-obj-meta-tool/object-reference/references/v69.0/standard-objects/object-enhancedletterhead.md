---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56afd613b2844ef37aa78472b2757dfaa07762416f2bee2439610f8046e123c9
title: EnhancedLetterhead
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enhancedletterhead.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enhancedletterhead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a11247e6a2fc2341b67b24961e127cb29eb68161a18ec0c37fa32193015a402
products:
  - Salesforce Platform
---
# EnhancedLetterhead

Represents an enhanced letterhead that can be associated with a Lightning email template that doesn’t use the Salesforce Merge Language (SML).

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the contents of the header and footer.

### LetterheadFooter

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The contents of the enhanced letterhead’s footer.

### LetterheadHeader

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The contents of the enhanced letterhead’s header.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the enhanced letterhead, such as Standard Company Letterhead.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EnhancedLetterheadFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

