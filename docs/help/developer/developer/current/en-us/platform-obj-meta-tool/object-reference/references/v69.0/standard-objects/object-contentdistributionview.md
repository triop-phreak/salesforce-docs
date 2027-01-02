---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc5bc8104ff6ea2ad7698c448ae89c109e637f636e31b396e79d6f6eb586114
title: ContentDistributionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contentdistributionview.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdistributionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7edbe245afed3bc872fd5c02157dc00f6624682e589b9ab4f698ccd5dca3d32b
products:
  - Salesforce Platform
---

# ContentDistributionView

Represents information about views of a shared document.

## Version

Introduced in API version 32.0.

This read-only object is available in API version 32.0 and later.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- - Content deliveries must be enabled to query content deliveries.
- Users (including users with the “View All Data” permission) can query only the files that they have access to. If the file is managed by a Content Library, the user must have “Deliver Content” enabled in the library permission definition and be a member of the library. If the file isn’t managed by a Content Library, the user must have the “Enable Creation of Content Deliveries for Salesforce Files” permission.
- ContentDistributionView can be deleted by an admin.
- If the shared document is deleted, the delete cascades to any associated ContentDistributionView. The ContentDistributionView is still queryable by using the `QueryAll` verb.
- Customer Portal users can’t access this object.
- Chatter Free users can’t access this object.

## Fields

### DistributionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the content delivery that the document is part of.

This is a relationship field.
- **Relationship name:** Distribution
- **Relationship type:** relationship
- **Refers to:** [ContentDistribution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdistribution.html)

### IsDownload

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** `true` if the shared document is downloaded; `false` if the shared document is viewed.
- **Default value:** false

### IsInternal

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** `true` if the shared document is viewed by a user in the same organization; `false` if viewed by an external user.
- **Default value:** false

### ParentViewId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of this instance of accessing the shared document.
- **Relationship name:** ParentView
- **Relationship type:** relationship
- **Refers to:** [ContentDistributionView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdistributionview.html)

## Usage

Use this read-only object to query information about users who are accessing shared documents.

