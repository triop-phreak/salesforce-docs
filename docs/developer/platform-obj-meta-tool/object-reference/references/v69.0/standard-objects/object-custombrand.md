---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6ee0c854aff58897a5283209a2f680dfc61f431a2810697122a95e02b13f34c
title: CustomBrand
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-custombrand.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custombrand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7b8642b1deca938e66a1a5ff95c2515d034bf636aae1115e9c6c2f6f13e9b74
products:
  - Salesforce Platform
---

# CustomBrand

Represents a custom branding and color scheme.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only when your org has digital experiences enabled.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the parent entity that this branding applies to. The parent entity can be an Experience Cloud site, organization, topic, or reputation level.

The branding applies to the entity that the `ParentId` references. For example, if the `ParentId` references a network ID, the branding applies to that Experience Cloud site only, and if the `ParentId` references an organization ID, the branding applies to the organization that it is accessed through, and so on. Label is `Branded Entity ID`.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [NavigationMenuItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-navigationmenuitem.html), [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html), [ReputationLevel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reputationlevel.html), [Stamp](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stamp.html), [Topic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-topic.html)

## Usage

Use this object along with [CustomBrandAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custombrandasset.md) to apply a custom branding scheme to your Experience Cloud site. The branding scheme for the site shows in both the user interface and in the Salesforce mobile app. You must have Create and Manage Experiences to customize site branding.

You can also use this object to apply a custom branding scheme to your org when it is accessed through the Salesforce mobile app.

