---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cea164ee1313d319d25ebac9b997fae1e663e04f0c12d8abb90c946b866a44e
title: SfdcPartnerTermSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sfdcpartnertermset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertermset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f08e8ccde161849baa7d4ad8f85dc99c2ac9e38907b18558c73bfa7a6be60e
products:
  - Salesforce Platform
---
# SfdcPartnerTermSet

Represents a set of contractual terms for a partner relationship. SfdcPartnerTermSet is a Partner Business Org (PBO) standard object storing partner contract terms that are propagated from the Channel Orders Application (COA).

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### CoaSyncTimestamp

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp that indicates when the PBO refreshed data from the COA.

### DefaultBillingFrequency

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Determines the default billing frequency in months for this channel contract.

### DefaultCancellationTerms

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Default number of days that the customer has to cancel an order.

### DefaultContractCurrency

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determines the default currency for this channel contract.
- **Possible values:**
  - **AUD**
  - **EUR**
  - **GBP**
  - **INR**
  - **JPY**
  - **SEK**
  - **USD**

### DefaultRenewalLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Default renewal length in months.

### IsDefaultContractAutoRenew

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Default value for whether a contracts auto-renews.
- **Default value:** false

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate), but not viewed it.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The name of the partner term set.

### OverrideLevel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determines the level of override allowed for contract terms on orders.
- **Possible values:**
  - **Order**

### PartnerApiKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API Key for the channel contract record on used to validate a request.

### PartnerContractTerm

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Partner term set copied from the COA.

### PartnerContractTermPbo

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** 18 character ID that references the PBO.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the Partner Contract Terms record in the COA.
- **Possible values:**
  - **Active**
  - **Inactive**
  - **Retired**

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of Partner Contract Terms record in the COA, which determines where the partner sells.
- **Possible values:**
  - **ISVForce_TM**

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerTermSetOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SfdcPartnerTermSetShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

