---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f840544c27346cfab3d6071b4b3253891cf91769d986a7be2e8c8079f94a9f59
title: SiteRedirectMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-siteredirectmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-siteredirectmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5651f98040da042c2aa33f43b82f7036a8bbde04a5bfd52a9630b19947192b27
products:
  - Salesforce Platform
---
# SiteRedirectMapping

Represents a site redirect from an external site to an Experience Cloud site.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if Digital Experiences is enabled for your org and Create and Set Up Experiences is enabled.

## Fields

### Action

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of the redirect.
- **Possible values:**
  - **Permanent** — Permanent
  - **Temporary** — Temporary

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the redirect is enabled.

Default value is `false`.
- **Default value:** false

### IsDynamic

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Indicates whether a redirect rule is dynamic.

Default value is `false`.
- **Default value:** false

### SiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the site for the redirect.

This field is a relationship field.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

### Source

- **Type:** url
- **Properties:** Create, Filter, Sort
- **Description:** The URL of the site you want to redirect.

### Target

- **Type:** url
- **Properties:** Create, Filter, Sort
- **Description:** The URL of the Experience Cloud site you want to users to visit.

## Usage

If you build a new site on Experience Cloud but you also have an old site on a different platform, ensure that users visit the new site. Use SiteRedirectMapping to redirect users from the external site to the Experience Cloud site.

