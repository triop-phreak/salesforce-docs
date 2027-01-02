---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5745aa4a081d547825710e8b402421d326467fba9036a99fc51f6ded55bc8c8
title: PaymentRetryRuleSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-paymentretryruleset.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-paymentretryruleset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 817da860b3c2b69f6cac8b6ac10b18d1352364015e8feccd9fbc1d806505595c
products:
  - Revenue Cloud
---

# PaymentRetryRuleSet

Represents the payment retry rule definition that defines how failed payments are retried based on the error codes across various retry categories. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanUseAltrnPaymentMethod

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an alternate payment method can be used on the last retry of the failed payment schedule item (`true`) or not (`false`). When set to `true`, the mostly recently added payment method is used to retry payments on the failed payment schedule items.

The default value is `false`.

### DefaultIntervalUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of time after which a payment batch run must retry the failed payments. The related payment retry rules inherit this value by default.

Valid values are `Days`, `Hours`, or `Minutes`.

### DefaultIntervalValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The single or comma-separated numeric values, after which the payment batch run must retry the failed payments. The related payment retry rules inherit this value by default.

### DefaultMaximumRetryCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of retries on the failed payment records. The related payment retry rules inherit this value by default.

### DefaultRetryIntervalType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the payment retry rule set must be applied to the failed payment records at fixed or staggered intervals of time. The related payment retry rules inherit this value by default.

Valid values are `Fixed` or `Staggered`.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the business details for the payment retry rule set.

### IsDefaultRuleSet

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the payment retry rule must be set as default for the org (`true`) or not (`false`).

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed the payment retry rule set record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed the payment retry rule set record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The user-specified name for the payment retry rule set.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the payment retry rule set.

Valid values are `Active` or `Draft`.

