---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a1098f59ed0b09d04156be108708a582c180895eb3ffdeba76e256a7873fa33
title: EmailStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-emailstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86853ed50f949eee6e8db31eeebad17b917fe120d9e309b01b0422f2840383e8
products:
  - Salesforce Platform
---
# EmailStatus

Represents the status of email sent.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeSObjects()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### EmailTemplateName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the EmailTemplate.

### FirstOpenDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date when the email was first opened by recipient. Label is **Date Opened**.

### LastOpenDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date when the email was last opened by recipient.

### TaskId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The activity (task or event) associated with the email. Label is **Activity ID**.

This is a relationship field.
- **Relationship name:** Task
- **Relationship type:** relationship
- **Refers to:** [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### TimesOpened

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Number of times the recipient opened the email.

### WhoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The WhoId represents a human such as a lead or a contact. WhoIds are polymorphic. Polymorphic means a WhoId is equivalent to a contact’s ID or a lead’s ID. The label is `Name ID`.

This is a polymorphic relationship field.
- **Relationship name:** Who
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

