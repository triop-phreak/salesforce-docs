---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40bb3e89c3277e3127f3b823d953ade768de54ed465aa34283c49aa4030f27b
title: CreditMemoAddressGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-creditmemoaddressgroup.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditmemoaddressgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce5e67eb9d11f49270bc0964364ea7b1ad5cd5455596f4042bf2ebc3ecded9c
products:
  - Revenue Cloud
---

# CreditMemoAddressGroup

Represents the storage of the buyer's address information, which is used to determine the tax credit amount for a buyer when a credit memo is issued. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Special Access Rules

You need the Credit Memo Operations User permission set to access this object.

## Fields

### Address

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The buyer's address.

### CreditMemoAddressGroupNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. The auto-generated reference number for the credit memo address group.

### CreditMemoId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the credit memo associated with the address group.

This field is a relationship field.

-   **Relationship Name**: CreditMemo
-   **Relationship Type**: Master-detail
-   **Refers To**: CreditMemo (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed a credit memo address group record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a credit memo address group record. If this value is null, it’s possible that the user only accessed the credit memo address group record or a related list view (`LastReferencedDate`), but not viewed the credit memo address group record itself.

