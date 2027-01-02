---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: def1849731f5334ffccb3fc2a4ca2c44caf18024027892924b6111e34036e432
title: DebitMemoAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-debitmemoaddress.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-debitmemoaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 155feb73ac38bfd44830df85756a7386a07b689335edabc68576e9265a3ece2e
products:
  - Revenue Cloud
---

# DebitMemoAddress

Represents the buyer's address information, which is used to determine the tax amount for a buyer when a debit memo is issued. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

You need Revenue Cloud Billing license and one of these permission sets to access this object.

-   Billing Admin permission set
-   Billing Operations User permission set
-   Payments Admin permission set
-   Payments Operation User permission set
-   Credit Memo Operations User permission set

## Fields

### Address

-   **Type**: address
-   **Properties**: Filter
-   **Description**: The billing or shipping address of the debit memo.

### DebitMemoAddressNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated reference number for the debit memo address.

### DebitMemoId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the debit memo associated with the address.

This field is a relationship field.

-   **Relationship Name**: DebitMemo
-   **Relationship Type**: Master-detail
-   **Refers To**: DebitMemo (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed a debit memo address record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a debit memo address record. If this value is null, it’s possible that the user only accessed the debit memo address record or a related list view (`LastReferencedDate`), but not viewed the debit memo address record itself.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[DebitMemoAddressHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

