---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9aa7aa542bf121a579ddd5667ee369d0b7119aa3f6c57622e174632560ab74ce
title: PendingOrderSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pendingordersummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pendingordersummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 789d4d56e6f7e875e09b921c696a956b76bfcbb2a33e7eace53465f721cfb004
products:
  - Salesforce Platform
---
# PendingOrderSummary

Object representing a B2C Commerce order ingested via High Scale Orders before an OrderSummary is created for it. Optimized for online transaction processing (OLTP).

## Version

Introduced in API version 55.0.

## Supported Calls

`describeLayout()`, `query()`

## Special Access Rules
- This object is only available in Salesforce Order Management orgs where the High Scale Orders feature is enabled.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the account or person account associated with the PendingOrderSummary. It represents the shopper in the storefront.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### BillToContactId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the Contact associated with the PendingOrderSummary. It represents the shopper in the storefront when not using person accounts.

This field is a relationship field.
- **Relationship name:** BillToContact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### BillingEmailAddress

- **Type:** email
- **Properties:** Filter, Group, Sort
- **Description:** Email address on the billing address.

### BillingPhoneNumber

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Phone number of the billing address.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the PendingOrderSummary.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field is used internally.

This field isn’t synced with ZOS, so you can’t use it in a query or insert operation.

### ExternalReferenceIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Used internally to prevent duplicate records. This value is case-sensitive. On creation, this value is set to `B2C realm ID` + "_" + `B2C instance ID` + "@" + `B2C Commerce catalog/domain ID` + "@" + `B2C Commerce order number`.

When the OrderSummary is created, this value is copied to its ExternalReferenceIdentifier field. If you ingest orders from multiple sources, you can maintain uniqueness by including a prefix based on the source.

### GrandTotalAmount

- **Type:** currency
- **Properties:** Filter, Sort
- **Description:** Total amount, including adjustments and tax, of the PendingOrderSummary.

### OrderNumber

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Name of the PendingOrderSummary.

### OrderedDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Date of the original order associated with this PendingOrderSummary.

### Payload

- **Type:** textarea
- **Description:** The order data payload.

### PayloadType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The datatype of the Payload.
- **Possible values:**
  - **JSON_GZIP** — JSON_GZIP
  - **JSON_RAW** — JSON_RAW

### ProcessingInstructions

- **Type:** textarea
- **Properties:** Nillable

### SalesChannelId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the SalesChannel associated with this PendingOrderSummary. The SalesChannel Name matches the B2C Commerce catalog/domain ID.

This field is a relationship field.
- **Relationship name:** SalesChannel
- **Relationship type:** relationship
- **Refers to:** [SalesChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-saleschannel.html)

### SalesStoreId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the RetailStore or WebStore associated with this PendingOrderSummary.

This field is a relationship field.
- **Relationship name:** SalesStore
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### ShopperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The first name and last name of the shopper that placed the original order.

## Usage

If you need to view or service an ingested B2C Commerce order before the automated High Scale Orders process has created an OrderSummary for it, you can manually trigger creation of the OrderSummary. In Salesforce, open the PendingOrderSummaries list, find the record, and click **Import**.

PendingOrderSummary only supports certain methods and queries. It doesn’t support Apex triggers.

Supported Apex Methods:

- `Database.query(queryString)`
- `Database.query(queryString, accessLevel)`

Supported SOAP API Methods:

- `create()`
- `delete()`
- `describeLayout()`
- `query()`
- `queryMore()`

Supported REST API Methods:

- `/services/data/vXX.X/sobjects/sObject/ GET`
- `/services/data/vXX.X/sobjects/sObject/id/ GET`
- `/services/data/vXX.X/sobjects/sObject/id/ DELETE`
- `/services/data/vXX.X/sobjects/sObject/id/ POST`
- `/services/data/vXX.X/sobjects/sObject/describe/compactLayouts/ GET`
- `/services/data/vXX.X/sobjects/sObject/quickActions/ GET`

Supported Queries:

- **convertCurrency() function**: Example: `SELECT Id, convertCurrency(AnnualRevenue) FROM Account`
- **Child-to-Parent subquery**: Example: `SELECT ExternalReferenceIdentifier, Account.Name FROM PendingOrderSummary WHERE ExternalReferenceIdentifier = 'a'`
- **Limit clause**: Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary WHERE ExternalReferenceIdentifier = 'a' LIMIT 1`
- **Filter by index**: Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary WHERE ExternalReferenceIdentifier = 'a'`
- **Filter by secondary index**: Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary WHERE AccountId = 'xxx'`
- **ORDER BY clause**: When using ORDER BY, you don’t need to specify a direction. However, if you sort ASC, you can’t use NULLS LAST. If you sort DESC, you can only use NULLS LAST.

  Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary ORDER BY ExternalReferenceIdentifier`

  Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary ORDER BY ExternalReferenceIdentifier ASC NULLS FIRST`

  Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary ORDER BY ExternalReferenceIdentifier DESC NULLS LAST`
- **Equality filter**: Range filters aren’t supported.

  Example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary WHERE ExternalReferenceIdentifier = 'realm_tenant@storesite@0000001'`

  Invalid example: `SELECT ExternalReferenceIdentifier FROM PendingOrderSummary WHERE ExternalReferenceIdentifier < 'a'`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PendingOrderSummaryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 56.0.

