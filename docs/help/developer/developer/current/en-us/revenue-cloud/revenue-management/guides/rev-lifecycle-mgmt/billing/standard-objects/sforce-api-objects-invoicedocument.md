---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69022ab8dd65bea37f030f76a34d9954abc15854c40826251450c5ed9cfffdb4
title: InvoiceDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-invoicedocument.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoicedocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cabcbb2b056b4f06af035246a00c40cccc00891b73b7b05d8d0a512c3855a726
products:
  - Revenue Cloud
---

# InvoiceDocument

Represents the PDF document generated for an invoice. This object is available in API version 63.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

You need Revenue Cloud Billing license, and the Billing Admin permission set or the Billing Operations User permission set to access this object.

## Fields

### ContentDocumentId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the generated PDF document.

This field is a relationship field.

-   **Relationship Name**: ContentDocument
-   **Refers To**: ContentDocument

### DateGenerated

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The date on which the PDF is generated.

### DocumentGenerationProcessId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the document generation process that contains the information used to create the PDF invoice.

This field is a relationship field.

-   **Relationship Name**: DocumentGenerationProcess
-   **Refers To**: DocumentGenerationProcess

### DocumentNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. A unique number assigned to the PDF invoice document.

### ErrorMessage

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Any errors that occur during PDF generation.

### InvoiceId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the Invoice to which the Invoice Doc is attached.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Relationship Type**: Master-detail
-   **Refers To**: Invoice (the master object)

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The status of the PDF generation process.

Valid values are `Blocked`, `Cancelled`, `Failure`, `Pending`, or `Success`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InvoiceDocumentFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[InvoiceDocumentHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

