---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b74f539f0db4fb698c4a063a24eb3c01feff8a4e9517c92909636c6de4a4885
title: DisputeReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-disputereason.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-disputereason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d82c80ba6ded290669c1dee9acedaf5b9ef988d2c8912305098b5aa3d9e87bbf
products:
  - Financial Services
---

# DisputeReason

Represents the reason for the transaction dispute. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### CardType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of card used in the transaction that's being disputed.
- **Possible values**:

  - `Credit Card`
  - `Debit Card`
  - `Prepaid Card`

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the reason.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a reason code is active (true) or not (false).
- **Default value**: `false`

### IsDocumentRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether supporting document is required (true) or not (false) for the reason code.
- **Default value**: `false`

### PaymentNetwork

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the payment network that faciliates the exchange of funds between parties involved.
- **Possible values**:

  - `ACH`
  - `American Express`
  - `Diners`
  - `Mastercard`
  - `Visa`
  - `Zelle`

### ReasonCode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies a unique code that identifies the primary reason for a disputed transaction.
- **Possible values**:

  - `4808`
  - `4834`
  - `4853`
  - `71`

### ReasonCodeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name associated with a reason code.

### ReasonCodeSubtype

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the subtype of the reason code.

### ReasonCodeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of the reason code.

### ReasonCodeValidFromDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start date of the validity of the reason code.

### ReasonCodeValidToDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end date of the validity of the reason code.

### ReasonSubcode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies a unique subcode that classifies a disputed transaction within a specific reason code.
- **Possible values**:

  - `1`
  - `2`
  - `3`
  - `4`
  - `5`
  - `6`
  - `7`

### ReasonSubcodeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name associated with a reason subcode.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DisputeReasonChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [DisputeReasonFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [DisputeReasonHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [DisputeReasonOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [DisputeReasonShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
