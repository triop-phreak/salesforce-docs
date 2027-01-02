---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cd4c93d62e2d49fd3bb2ba4620642fa4503bfcc4a26e7ec1c246d05dbca9cc3
title: EmailServicesFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emailservicesfunction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailservicesfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a79ccf581c8a58fc39a54932639678574544c226ed9b384e0cce5c6f9d14752
products:
  - Salesforce Platform
---
# EmailServicesFunction

An email service.

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### AddressInactiveAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates what the email service does with messages received at an email address that is inactive.

One of the following values:
- **Possible values:**
  - **UseSystemDefault** — UseSystemDefault — The system default is used. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **Bounce** — Bounce — The email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **Discard** — Discard — The email service deletes the message without notifying the sender. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **Requeue** — Requeue — The email service queues the message for processing in the next 24 hours. If the message is not processed within 24 hours, the email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

### ApexClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. The ID of the Apex class that the email service uses to process inbound messages.

This field is required for API version 12.0 and later.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### AttachmentOption

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the types of attachments the email service accepts. One of the following values:
- **Possible values:**
  - **None** — None — The email service accepts the message but discards any attachment. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **NoContent** — NoContent — The attachment metadata (filename, MIME type, and so on) is provided to the Apex class, but the body is set to `null`. There was no previous numeric value for this choice.
  - **TextOnly** — TextOnly — The email service only accepts the following types of attachments: Attachments with a Multipurpose Internet Mail Extension (MIME) type of text. Attachments with a MIME type of application/octet-stream and a file name that ends with either a .vcf or .vcs extension. These are saved as text/x-vcard and text/calendar MIME types, respectively. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **BinaryOnly** — BinaryOnly — The email service only accepts binary attachments, such as image, audio, application, and video files. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **All** — All — The email service accepts any type of attachment. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

### AuthenticationFailureAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates what the email service does with messages that fail or do not support any of the authentication protocols if the `IsAuthenticationRequired` field is true.

One of the following values:
- **Possible values:**
  - **UseSystemDefault** — UseSystemDefault — The system default is used. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **Bounce** — Bounce — The email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **Discard** — Discard — The email service deletes the message without notifying the sender. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **Requeue** — Requeue — The email service queues the message for processing in the next 24 hours. If the message is not processed within 24 hours, the email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

### AuthorizationFailureAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates what the email service does with messages received from senders who are not listed in the `AuthorizedSenders` field on either the email service or email service address.

One of the following values:
- **Possible values:**
  - **UseSystemDefault** — UseSystemDefault — The system default is used. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **Bounce** — Bounce — The email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **Discard** — Discard — The email service deletes the message without notifying the sender. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **Requeue** — Requeue — The email service queues the message for processing in the next 24 hours. If the message is not processed within 24 hours, the email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

### AuthorizedSenders

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Configures the email service to only accept messages from the email addresses or domains listed in this field. If the email service receives a message from an unlisted email address or domain, the email service performs the action specified in the `AuthorizationFailureAction` field. Leave this field blank if you want the email service to receive email from any email address.

### ErrorRoutingAddress

- **Type:** email
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 17.0
- **Description:** The destination email address for error notification email messages when `IsErrorRoutingEnabled` is `true`.

### FunctionInactiveAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates what the email service does with messages it receives when the email service itself is inactive.

One of the following values:
- **Possible values:**
  - **UseSystemDefault** — UseSystemDefault — The system default is used. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **Bounce** — Bounce — The email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **Discard** — Discard — The email service deletes the message without notifying the sender. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **Requeue** — Requeue — The email service queues the message for processing in the next 24 hours. If the message is not processed within 24 hours, the email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

### FunctionName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the email service.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this object is active (`true`) or not (`false`).
- **Default value:** false

### IsAuthenticationRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Configures the email service to verify the legitimacy of the sending server before processing a message. The email service uses the SPF, SenderId, and DomainKeys protocols to verify the sender's legitimacy: If the sending server passes at least one of these protocols and does not fail any, the email service accepts the email. If the server fails a protocol or does not support any of the protocols, the email service performs the action specified in the `AuthenticationFailureAction` field.
- **Default value:** false

### IsErrorRoutingEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 17.0
- **Description:** When incoming email messages can’t be processed, indicates whether error notification email messages are routed to a chosen address or to the senders.
- **Default value:** false

### IsTextAttachmentsAsBinary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 18.0
- **Description:** If `true`, text attachments are supplied to the Apex code as a `Messaging.BinaryAttachment` instead of as a `Messaging.TextAttachment`. This means that the body is supplied as an Apex Blob instead of as an Apex String.
- **Default value:** false

### IsTlsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Not currently in use.
- **Default value:** false

### OverLimitAction

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates what the email service does with messages if the total number of messages processed by all email services combined has reached the daily limit for your organization.

One of the following values:

The system calculates the limit by multiplying the number of user licenses by 1,000.
- **Possible values:**
  - **UseSystemDefault** — UseSystemDefault — The system default is used. (In API version 41.0 and earlier, the value specified for this choice is `0`.)
  - **Bounce** — Bounce — The email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `1`.)
  - **Discard** — Discard — The email service deletes the message without notifying the sender. (In API version 41.0 and earlier, the value specified for this choice is `2`.)
  - **Requeue** — Requeue — The email service queues the message for processing in the next 24 hours. If the message is not processed within 24 hours, the email service returns the message to the sender with a notification that explains why the message was rejected. (In API version 41.0 and earlier, the value specified for this choice is `3`.)

## Usage

This object supports the email services feature, which allows you to create automated processes that use Apex classes to process the contents, headers, and attachments of inbound email. For example, you can create an email service that automatically creates contact records based on contact information in messages.

