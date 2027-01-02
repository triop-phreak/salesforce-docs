---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 402fd2e578d72e28595451feb926e0100f25159bf14102d0ae42061877ceae63
title: ListEmailSentResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-listemailsentresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemailsentresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f1010a3f3834ee6f363102a3d838e8869e93e92ba4f5314de7874521d42e6c
products:
  - Salesforce Platform
---
# ListEmailSentResult

Represents the results of a list email sent from Salesforce, or sent from Account Engagement and synced to Salesforce. It contains transport headers and information specific to the associated send action.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCadenceStepTrackerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The ID of the action cadence step tracker related to the individual recipient of the list email. Used for automated emails in Sales Engagement.

Users must have the Sales Engagement Cadence Creator or Sales Engagement User permission enabled.
- **Relationship name:** ActionCadenceStepTracker
- **Relationship type:** relationship
- **Refers to:** [ActionCadenceStepTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencesteptracker.html)

### ActivityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The task representation of the sent email.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### EmailAddress

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### FirstClickedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp for when the email link was first clicked.

### FirstOpenedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp for when the email was first opened.

### HasReply

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Description:** Indicates whether the email has a reply (`true`) or not (`false`) The default value is `false`.
- **Default value:** false

### Headers

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 53.0
- **Description:** The internet message headers of the email used for debugging and email threading purposes.

### IsClicked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether the individual copy of the list email is clicked `true` or `false`. The default value is `false`.
- **Default value:** false

### IsLinkTracked

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Indicates whether there are any URLs in the email that can be tracked (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsOpenTracked

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Indicates whether the email is trackable (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### IsOpened

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether the email has been opened (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### LastClickedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp when the email was last clicked.

### LastOpenedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The timestamp when the email was last opened.

### ListEmailId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the list email that's associated with the email.
- **Relationship name:** ListEmail
- **Relationship type:** masterdetail
- **Refers to:** [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html)

### MessageIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The internet ID of an email.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the list email sent result.

### Reason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the reason why a list email failed to send.
- **Possible values:**
  - **Bounced** — Bounced
  - **DomainUnauthorized** — DomainUnauthorized
  - **NoEmail** — NoEmail — No Email Address
  - **OptedOut** — OptedOut — Opted Out
  - **OutOfOffice** — OutOfOffice — Out of Office
  - **Restricted** — Restricted — Restricted Address
  - **SoftBounced** — SoftBounced — Soft Bounced

### RecipientId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the individual list email recipient. This field is a polymorphic relationship field.
- **Relationship name:** Recipient
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Result

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the result of the sent list email.
- **Possible values:**
  - **Failed** — Failed
  - **NotSent** — NotSent
  - **Sent** — Sent

### ThreadIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The thread ID of the email.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ListEmailSentResultChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 52.0.

