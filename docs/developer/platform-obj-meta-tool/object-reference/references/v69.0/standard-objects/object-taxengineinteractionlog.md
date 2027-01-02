---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66bed1551f7224b787c2ae0db559512cfce76943584f40bf2056f7f6b5814948
title: TaxEngineInteractionLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-taxengineinteractionlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxengineinteractionlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbdabbf0324c10195849e42307e72eedc29e7ca4b4a08d8b8ce615b0d82edc4d
products:
  - Salesforce Platform
---
# TaxEngineInteractionLog

A record of a communication with an external tax engine following a tax calculation request.

## Version

Introduced in API version 55.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxengineinteractionlog.md).

## Fields

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Optional user-defined description for providing more information about the tax engine interaction log.

### DocumentCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Document code of the transaction for which the tax engine integration log was captured.

### EffectiveDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the tax engine request takes effect. This date is available for reference and bookkeeping only and doesn’t have any impact on tax calculation.

### InteractionHttpStatusCode

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The HHTP result code of the external callout made to a third-party tax engine provider. Refer to your third-party tax engine provider’s documentation for details about the specific codes returned.

### InteractionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Shows the type of request made to the tax engine. In Subscription Management Summer ‘22, only `CalculateTax` is supported.
- **Possible values:**
  - **CalculateTax** — CalculateTax

### ReferenceEntity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The record on which tax was calculated.

### Request

- **Type:** base64
- **Properties:** Filter, Nillable, Sort

### RequestBody

- **Type:** base64
- **Description:** Contains the content of the tax calculation API request.

### RequestContentType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Shows the type of data passed in the request. For example, `application/html` or `text/csv`.

### RequestFileFieldData

- **Type:** id
- **Properties:** Nillable

### RequestLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The character length of text within the request body.

### RequestName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the request.

### RequestTaxTransactionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### Response

- **Type:** base64
- **Properties:** Filter, Nillable, Sort

### ResponseBody

- **Type:** base64
- **Description:** Contains the content of the tax calculation API response.

### ResponseContentType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Shows the method used to deliver the tax calculation API response, such as `application/html` or `text/vnd.salesforce.quip-template`.

### ResponseFileFieldData

- **Type:** id
- **Properties:** Nillable

### ResponseLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The character length of text within the response body.

### ResponseName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Name of the response from the tax engine.

### ResponseTaxTransactionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### ResultCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The code describing the result of the request.
- **Possible values:**
  - **AdapterException** — AdapterException — The Apex adapter interface for the tax provider threw an exception.
  - **Success** — Success — The request was successful.
  - **TaxEngineError** — TaxEngineError — An error occurred while processing the request. See the log for details.
  - **ValidationError** — ValidationError — A validation error occurred. Check that the request is complete and valid.

### TaxEngineId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the tax engine used in the tax calculation process.

This field is a relationship field.
- **Relationship name:** TaxEngine
- **Relationship type:** relationship
- **Refers to:** [TaxEngine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxengine.html)

### TaxEngineInteractionLogNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A system-generated number for a log entry.

