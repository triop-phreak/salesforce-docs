---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6315ac4d8ddb5c6be66c6755f5b655625cbdaf0b00124397a6776b0c594d6f0
title: LiveChatVisitor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechatvisitor.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatvisitor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09528f7afb87d7225f6b5dfc768c12b30e95d96df7a25fe7768757c06d0385ba
products:
  - Salesforce Platform
---
# LiveChatVisitor

Represents a website visitor who has started or tried to start a chat session.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `delete()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the visitor

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The session key used to uniquely identify the visitor.

## Usage

Use this object to query and manage live chat visitors.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LiveChatVisitorChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

