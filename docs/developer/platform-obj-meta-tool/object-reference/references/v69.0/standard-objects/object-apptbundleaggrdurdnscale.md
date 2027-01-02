---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21f14c9be67dad85a9b345c28a231ff55a491908f2aa8ed7982acdd66814d153
title: ApptBundleAggrDurDnscale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apptbundleaggrdurdnscale.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrdurdnscale.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 892a87a5a63153d2395331334f28ec2a540dce428726f6b7dae0abb1b181478d
products:
  - Salesforce Platform
---

# ApptBundleAggrDurDnscale

Sums the duration of the bundle members, reduced by a predefined percentage.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Bundling must be enabled in the Field Service Settings.
- The Field Service Admin, Field Service Bundle for Dispatcher, and Field Service Integration permission sets must be enabled.

## Fields

### BundleAggregationPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent appointment bundle aggregation policy.

This is a relationship field.
- **Relationship name:** BundleAggregationPolicy
- **Relationship type:** masterdetail
- **Refers to:** [ApptBundleAggrPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundleaggrpolicy.html)

### FromBundleMemberNumber

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of the first bundle member to which the downscale is applied.
- **Default value:** 2

### MaxReduction

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum reduction that can be applied to a bundle member.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the appointment bundle aggregation downscale policy.

### PercentageOfReduction

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The percentage of duration reduction.
- **Default value:** 0

### ToBundleMemberNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of the last bundle member to which the downscale is applied.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApptBundleAggrDurDnscaleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

