---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 702ad829e21d75677789e75773d716b993c1e4dd3e7aee174b1f99b13b53ce39
title: DocumentRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-documentrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5864a05b4e3e136ae5836bf021a2c3b9b1d64e36cdd0a6b845aae3b71f0ea11
products:
  - Salesforce Platform
---

# DocumentRecipient

Connects a Service Report to a Digital Signature.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DeliveredDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### DigitalSignatureId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Digital Signature to be used on the Service Report.

This field is a relationship field.
- **Relationship name:** DigitalSignature
- **Relationship type:** relationship
- **Refers to:** [DigitalSignature](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-digitalsignature.html)

### DigitalSignatureUrl

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Link to request signature from Experience Cloud site.

### DocumentAccessKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The document sent to the recipient.

This field is a polymorphic relationship field.
- **Relationship name:** Document
- **Relationship type:** polymorphic
- **Refers to:** CryptoTransactionEnvelope, DocumentEnvelope, [ServiceReport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicereport.html)

### DocumentRecipient

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Number automatically assigned to a new record.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### FinalStatusDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### LegalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### LocaleCode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### QuoteDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** QuoteDocument
- **Relationship type:** relationship
- **Refers to:** [QuoteDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotedocument.html)

### RecipientId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The recipient to sign the document.

This field is a polymorphic relationship field.
- **Relationship name:** Recipient
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), CryptoProdtCatgWalletRole, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RecipientName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### RecipientSequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RoutingOrder

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update

### Signature

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 55.0

### SignatureIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** A unique identifier that associates `DocumentRecipient` with a signature Lightning web component (LWC) on the report page layout, telling you where on the report the signature goes.

### SignatureStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The status of the signature. The default value is `Completed`.
- **Possible values:**
  - **Completed** — Completed
  - **Skipped** — Skipped

### SignatureStatusReason

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** An explanation for the signature status. For example, a reason why the signature was skipped.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the document recipient record.

The default value is `None`.
- **Possible values:**
  - **Completed** — Completed
  - **Declined** — Declined
  - **Delivered** — Delivered
  - **None** — None (default)
  - **Sent** — Sent
- **Default value:** None

### StatusReason

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The final status reason.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DocumentRecipientFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DocumentRecipientOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DocumentRecipientShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

