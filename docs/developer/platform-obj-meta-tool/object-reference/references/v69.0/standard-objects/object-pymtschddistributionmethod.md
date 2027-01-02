---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7a169206efbe4cbc711ab5b8543c9a83e9060e119264a7433e422d9ee362374
title: PymtSchdDistributionMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pymtschddistributionmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pymtschddistributionmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d353ecdf943a9557f31ce446b804c86118ae5044745356001fe75f57a779b8b
products:
  - Salesforce Platform
---
# PymtSchdDistributionMethod

Indicates how the total payment is divided into partial payments.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pymtschddistributionmethod.md).

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** User-entered description of the payment schedule distribution method.

### DistributionCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of payment schedule items for the payment schedule. The payment schedule items are used to distribute the payment schedule’s total payment into partial payments.

Possible values are:

- `1`—Full distribution. Currently, each payment schedule must have exactly one payment schedule item.

### DistributionMethodType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Distribution method time interval.
- **Possible values:**
  - **FullDistribution** — FullDistribution — The full amount on the payment schedule is distributed to a single payment schedule item.
  - **LumpSum** — LumpSum — The specified payment amount on the payment schedule is distributed to a single payment schedule item.Available in API version 65.0 and later with Financial Services and Automotive Cloud.
  - **Monthly** — Monthly — The specified payment amount on the payment schedule is distributed evenly across multiple monthly payments.Available in API version 65.0 and later with Financial Services and Automotive Cloud.
  - **Quarterly** — Quarterly — The specified payment amount on the payment schedule is distributed evenly across multiple quarterly payments.Available in API version 65.0 and later with Financial Services and Automotive Cloud.
  - **Weekly** — Weekly — The specified payment amount on the payment schedule is distributed evenly across multiple weekly payments.Available in API version 65.0 and later with Financial Services and Automotive Cloud.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** User-entered name for the payment schedule distribution method.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PymtSchdDistributionMethodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

