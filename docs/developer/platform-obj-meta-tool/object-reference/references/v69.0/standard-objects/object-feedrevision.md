---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47e5800d1390b689ed9f56892aa1e0b3b5e1418572b606258198bc2c76b55e2b
title: FeedRevision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-feedrevision.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedrevision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95d66f9eded5c24abc635f08a4c467fd5439a648aa87f161bddc9fcc7ed3e2c7
products:
  - Salesforce Platform
---
# FeedRevision

Holds the revision history of a specific feed item or comment, including a list of attributes that changed for each revision.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Action

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Holds the type of modification to the underlying feed item or comment attribute. `Action` can have the value `Changed`.

### EditedAttribute

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Identifies the part of the feed item or comment which was modified. A single revision can have many edited attributes.

### FeedEntityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Identifies the modified feed item or comment.
- **Relationship name:** FeedEntity
- **Relationship type:** polymorphic
- **Refers to:** [FeedComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feedcomment.html), [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html)

### IsValueRichText

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 35.0
- **Description:** Indicates whether the feed item `Body` contains rich text. If you post a rich text feed comment using SOAP API, set `IsRichText` to `true` and escape HTML entities from the body. Otherwise, the post is rendered as plain text.

Rich text supports the following HTML tags:

- `<p>`
 Though the `<br>` tag isn’t supported, you can use `<p>&nbsp;</p>` to create lines.
- `<a>`
- `<b>`
- `<code>`
- `<i>`
- `<u>`
- `<s>`
- `<ul>`
- `<ol>`
- `<li>`
- `<img>`
 The `<img>` tag is accessible only through the API and must reference files in Salesforce similar to this example: `<img src="sfdc://069B0000000omjh"></img>`

In API version 35.0 and later, the system replaces special characters in rich text with escaped HTML. In API version 34.0 and prior, all rich text appears as a plain-text representation.
- **Default value:** false

### OriginNetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Experience Cloud site in which a user modified the feed item or comment. This field is only available, if digital experiences is enabled for your org.
- **Relationship name:** OriginNetwork
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### Revision

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The revision number of the feed item or comment.

### Value

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Identifies the value of the `EditedAttribute` field before the update.

## Usage

This object tracks the changes made to a feed item or feed comment and stores a list of attributes that changed for each revision.

- To query the FeedRevision object, users need the View All Data permission or supply a WHERE clause on the `FeedEntityId`.

