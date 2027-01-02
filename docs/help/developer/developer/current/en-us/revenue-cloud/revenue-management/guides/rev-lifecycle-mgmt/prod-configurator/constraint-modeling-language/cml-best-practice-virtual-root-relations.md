---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da5a6cff2d029e8905587d656e6453c38e3a3e2250c3dac403a94ee5af201259
title: "Virtual Root Relationships: Avoid Overlapping Types and Set the Sequence"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-best-practice-virtual-root-relations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-best-practice-virtual-root-relations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2f2db51ec63eb66e0cc0969c7f5e34b98f776f0576f783c00ae30ed680d9a1e
products:
  - Revenue Cloud
---

# Virtual Root Relationships: Avoid Overlapping Types and Set the Sequence

When several relationships on a virtual root read from the same source context node, make sure that each relationship accepts a distinct type, and set the sequence of each relationship explicitly.

## Avoid Generic Relationships That Overlap Specific Ones

A relationship accepts instances of its type and of all its subtypes. Say two relationships use the same `sourceContextNode`, one targets a base type such as `LineItem`, and the other targets a subtype of `LineItem`. A single transaction line then qualifies for both relationships, and the configurator adds the product twice.

Don't define a relationship to a base type alongside relationships to its subtypes. Keep only the specific relationships. If you need a relationship for all other lines, point it at a separate type that the specific types don't extend.

Don't use `@(split = false)` to work around the duplicate lines. It prevents users from adding the product more than once.

## Set the Sequence of Each Relationship

The constraint engine doesn't always process relationships in the order that they're defined in CML. When one relationship drives another, such as a rule that adds products to one relationship based on another, set `sequence` on each relationship. That way the driving relationship is processed first.

In this example, `Quote` has no generic `LineItem` relationship, and `membershipFees` is processed before the fee relationships that depend on it.



```nolang
type LineItem;
type MembershipFee : LineItem;
type IntegrationFee : LineItem;
type MaintenanceFee : LineItem;

@(virtual = true)
type Quote : LineItem {
    @(sourceContextNode = "SalesTransaction.SalesTransactionItem", sequence = 1)
    relation membershipFees : MembershipFee[0..20];

    @(sourceContextNode = "SalesTransaction.SalesTransactionItem", sequence = 2)
    relation integrationFees : IntegrationFee[0..10];

    @(sourceContextNode = "SalesTransaction.SalesTransactionItem", sequence = 3)
    relation maintenanceFees : MaintenanceFee[0..10];
}
```
