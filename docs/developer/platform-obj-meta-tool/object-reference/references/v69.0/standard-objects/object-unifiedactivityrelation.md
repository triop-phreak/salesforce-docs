---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faf564236a1ceba5636cfe958ef15ecc7c0ea65838f817f93aa963c493c0f4d5
title: UnifiedActivityRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-unifiedactivityrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivityrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54a78af1e251bb04b3e54b96f8a43b41d14c83a8bc3c56e0bf8b4768753170b4
products:
  - Salesforce Platform
---
# UnifiedActivityRelation

Represents a relationship between an activity and a related record that’s a target or topic of the activity. For example, a related record can be an opportunity, account, and so on.

## Version

Available for reports and dashboards in API version 59.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

**note:** This object is available only for reporting. It isn’t supported for SOQL queries and APIs.

## Special Access Rules

We’re retiring Einstein Activity Capture Activity 360 Reporting. Starting in Summer ’25, this object isn’t available with Einstein Activity Capture unless Activity 360 Reporting was enabled in your org in Spring ’25 or earlier. See Knowledge Article: [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1)

## Fields

### ActivityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the activity. This field is a polymorphic relationship field.
- **Relationship name:** Activity
- **Relationship type:** relationship
- **Refers to:** [UnifiedActivity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedactivity.html), [UnifiedVideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvideocall.html), [UnifiedVoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unifiedvoicecall.html)

### RelatedId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the related record. This field is a polymorphic relationship field.
- **Relationship name:** Related
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

