---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b010c173ac5c9f7a2c29dfaf6575ca2ca15048a37496e8410952f6bd28e8786e
title: MessagingTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-messagingtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f7a18ed7ceba634c579e0b6c7e428aadcdc8391baa718475bf5d54189df2059
products:
  - Salesforce Platform
---
# MessagingTemplate

Represents a Messaging template used to send pre-formatted messages.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 43.0
- **Description:** The description of the Messaging template.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name for the Messaging template.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the Messaging template.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label of the Messaging template.

### Message

- **Type:** textarea
- **Properties:** Create, Update
- **Introduced:** API version 43.0
- **Description:** The body text of the Messaging template.

