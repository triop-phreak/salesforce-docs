---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341f80ff00d5779aff15e55beb64832fd6bfee32dadfd14e5f6954433ae47d9a
title: DigitalPassTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/standard-objects/sforce-api-objects-digitalpasstemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-digitalpasstemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b7a4ce42e1beada3cb2cb0468e696c8e5e362191d726c0462472db1c2cb4cd3
products:
  - Loyalty Management
---

# DigitalPassTemplate

Represents a template for creating digital passes, such as loyalty membership cards or coupons. It outlines the pass's design, data fields, and functionality, enabling the generation of multiple unique passes from a single, reusable template. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Configuration

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The JSON configuration containing layout, identifiers, endpoints, and field structures required to generate Apple Wallet passes. This field is available in API version 69.0 and later.

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the digital pass template.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the digital pass template.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the owner of this object.

This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ServiceProvider

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The organization that develops the digital pass.

Possible values are:

- `Google`

### ServicePrvdTmplIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the external template used by the digital pass. For Apple Wallet, this value is the certificate label.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The status of the digital pass template.

Possible values are:

- `ActivationInProgress`—Activation In Progress
- `Active`
- `Draft`
- `Inactive`

The default value is `Draft`.

### StatusReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the current status of the digital pass template. Displays the detailed error message from the system in case of digital wallet activation failure.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Specifies the type of the digital pass template.

Possible values are:

- `EventTicket`—Event Ticket
- `GiftCard`—Gift Card
- `Loyalty`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[DigitalPassTemplateChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[DigitalPassTemplateHistory](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[DigitalPassTemplateOwnerSharingRule](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-ownersharingrule.md):** Sharing rules are available for the object.

**[DigitalPassTemplateShare](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-share.md):** Sharing is available for the object.
