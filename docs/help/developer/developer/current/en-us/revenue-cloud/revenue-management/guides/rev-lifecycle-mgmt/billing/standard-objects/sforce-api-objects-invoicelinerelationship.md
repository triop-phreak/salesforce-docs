---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01f328f1f7a446e3e2901ad1e7794104e8133e58da843c62aac16584970ec4e3
title: InvoiceLineRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-invoicelinerelationship.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoicelinerelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db41298b79e64f0ddfabfb6e8df12cd56edb6d24e7b4c63ad01048b29dc32875
products:
  - Revenue Cloud
---

# InvoiceLineRelationship

Represents a relationship between invoice line items to support bundles where one parent invoice line has multiple child invoice lines. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

You need the Billing Admin permission set to access this object.

## Fields

### AssociatedInvoiceLineId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the related invoice line record. In a bundle relationship, this invoice line is the child.

This field is a relationship field.

-   **Relationship Name**: AssociatedInvoiceLine
-   **Refers To**: InvoiceLine

### AssociatedInvoiceLinePricing

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Required. This field describes how the related invoice line is priced relative to the primary invoice line.

Valid values are `IncludedInBundlePrice` or `NotIncludedInBundlePrice`.

### AssociatedInvoiceLineRole

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Required. This field describes the role of the related invoice line in the relationship. The value is derived from the `AssociatedProductRoleCat` field of the ProductRelationshipType object.

Valid values are `AddOnComponent`, `BundleComponent`, `ClassificationComponent`, or `SetComponent`.

### InvoiceId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the related invoice record.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Refers To**: Invoice

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed an invoice line relationship record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed an invoice line relationship record. If this value is null, it’s possible that the user only accessed the invoice line relationship record or a related list view (`LastReferencedDate`), but not viewed the invoice line relationship record itself.

### MainInvoiceLineId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the primary invoice line record. In a bundle relationship, this invoice line is the parent.

This field is a relationship field.

-   **Relationship Name**: MainInvoiceLine
-   **Relationship Type**: Master-detail
-   **Refers To**: InvoiceLine (the master object)

### MainInvoiceLineRole

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Required. This field describes the role of the primary invoice line in the relationship. The value is derived from the `MainProductRoleCat` field of the ProductRelationshipType object.

Valid values are `AddOn`, `Bundle`, or `Set`.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. An auto-generated number identifying the invoice line relationship.

### ProductRelationshipTypeId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the product relationship type record between the main and associated invoice lines.

This field is a relationship field.

-   **Relationship Name**: ProductRelationshipType
-   **Refers To**: ProductRelationshipType

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[InvoiceLineRelationshipFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[InvoiceLineRelationshipHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

