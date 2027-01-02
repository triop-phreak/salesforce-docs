---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 600e02b1b1f48609b5fef182330fc6ade98f37e09831d20744053a777dc00bd0
title: ApexEmailNotification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apexemailnotification.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexemailnotification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab03aea5a63038dc077fb329823a89d09333651e695d50c74ed2f43f183f1e98
products:
  - Salesforce Platform
---

# ApexEmailNotification

Stores a Salesforce user ID or external email address to be notified when unhandled Apex exceptions occur.

**note:** Each ApexEmailNotification contains either an email or a user ID, but not both.

## Version

Introduced in API version 35.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Email

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The external email address to which the notification is sent. Mutually exclusive with the `UserId` field.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user to which the notification is sent. Mutually exclusive with the `Email` field.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

To notify users of your org at the email addresses they have on record, use `UserId`. To notify external users or alternate email addresses, use `Email`.

