---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 461173e91b4f829a45292e12b27f9db652b8739828e9a2d1e2b668aed29b873a
title: QuotLineItmUseRsrcGrant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotlineitmusersrcgrant.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotlineitmusersrcgrant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 727b4216e67b57197ff3b16fa1e5903fb5bf80ed3983839c51fffa064522df0a
products:
  - Revenue Cloud
---

# QuotLineItmUseRsrcGrant

Represents the negotiated grants for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### GrantQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The granted or negotiated quantity of a usage resource associated with the usage product.

### GrantType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of model that defines how the usage resource is consumed.

Valid values are `Commit` or `Grant`.

The default value is `Grant`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated identifier for the quote line item usage resource grant record. For example, QLIURG-00004 or QLIURG-4567.

### ProductUsageGrantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product usage grant associated with the quote line item.

This field is a relationship field.

-   **Relationship Name**: ProductUsageGrant
-   **Refers To**: ProductUsageGrant

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The quote line item associated with the usage product.

This field is a relationship field.

-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

### TokenResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage resource of category Token associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: TokenResource
-   **Refers To**: UsageResource

### UsageGrantRefreshPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage grant refresh policy associated with the usage resource related to the usage product added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageGrantRefreshPolicy
-   **Refers To**: UsageGrantRenewalPolicy

### UsageGrantRolloverPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage grant rollover policy associated with the usage resource related to the usage product added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageGrantRolloverPolicy
-   **Refers To**: UsageGrantRolloverPolicy

### UsageResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The usage resource associated with the usage product that's added as the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

### ValidityPeriodTerm

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration for which the usage resource grant is valid, when used with the validity period units.

### ValidityPeriodUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The length of a validity period for the usage resource grant, when used with the validity period term.

Valid values are `Month`, `None`, or `Year`.

