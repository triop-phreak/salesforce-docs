---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369750d5bebe12e7b9b7c521aae5bf804673695c5d007499d9483f731a0b054a
title: Advanced Approvals Fields on Approval Work Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/standard-objects/adv-approvals-capture-fields-on-approvalworkitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/adv-approvals-capture-fields-on-approvalworkitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5af68934cb1022d79b643d217cce356564cedcc37c4b87348df06369f8296c65
products:
  - Revenue Cloud
---

# Advanced Approvals Fields on Approval Work Item

Standard and custom fields extend the standard Approval Work Item object for use in Advanced Approvals.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules

This object is available in Enterprise, Unlimited, and Developer Editions.

## Fields

### ApprovalChainName

**Type:** string

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The name of the related approval chain. This field is populated when there are multiple approval chains that are run in parallel. This field is only available with Advanced Approvals enabled.

### CurrencyIsoCode

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Available only for organizations with the multicurrency feature enabled. Contains the ISO code for any currency allowed by the organization.

Valid values are:

-   `AED`—UAE Dirham
-   `AUD`—Australian Dollar
-   `BRL`—Brazilian Real
-   `CAD`—Canadian Dollar
-   `EUR`—Euro
-   `GBP`—British Pound
-   `INR`—Indian Rupee
-   `JPY`—Japanese Yen
-   `SEK`—Swedish Krona
-   `USD`—U.S. Dollar

The default value is `USD`.

### IsAutoReviewed

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the approval work item is eligible for smart approval (true) or not (false).

The default value is `false`.

### IsEligibleForSmartApproval

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the approval work item is eligible for smart approval ( `true`) or not ( `false`).

The default value is `false`.

### SmartApprovalBasisWorkItemId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort, Update

**Description:** The previous approval work item used as a reference for the auto-approval evaluation.

This field is a relationship field.

**Relationship Name:** SmartApprovalBasisWorkItem

**Refers To:** ApprovalWorkItem

