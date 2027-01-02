---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7024c9455ebff9e66813266561cefdb2c7712e1ea0863ac835498dd34478b186
title: InvoiceAddressGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-invoiceaddressgroup.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoiceaddressgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d24f8719a71a42c291bda5ebe77c5d6124049fc87d134b9066721b04e3938eac
products:
  - Revenue Cloud
---

# InvoiceAddressGroup

Represents the storage of the buyer's address information. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Special Access Rules

You need the Billing Operations User permission set to access this object.

## Fields

### Address

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The buyer's address. See [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/compound_fields_limitations.htm#compound_fields_limitations) for details on geolocation compound fields.

### InvoiceAddressGroupNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. The auto-generated reference number for the invoice address group.

### InvoiceId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the invoice associated with the address group.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Relationship Type**: Master-detail
-   **Refers To**: Invoice (the master object)

