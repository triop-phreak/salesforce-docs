---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c63823ea0fba5d4500fcb4a3b54c385a8e31752c8680c64fcb5c719f7062dff
title: NetworkPageOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkpageoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkpageoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69ad96bac19b9c2103fcc5574c80b966bff32be6c4b52bbf1bc6721d5876dafd
products:
  - Salesforce Platform
---
# NetworkPageOverride

Represents information about custom pages used to override the default pages in Experience Cloud sites. You can create Experience Builder or Visualforce pages and override the default pages in a site. Using custom pages allows you to create a more personalized experience for your users.

## Version

Introduced in API version 34.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- - Only users with the Create and Setup Experiences permission can update this object.
- You can’t override the Change Password Page with a page created using Experience Builder. You can only override it with a Visualforce page.

## Fields

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the Experience Cloud site where a custom page is used to override a default page.
- **Relationship name:** Network
- **Relationship type:** masterdetail
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### OverrideSetting

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of the page used to override a default page in the Experience Cloud site. `OverrideSetting` can take the following values:
- **Possible values:**
  - **Standard** — Standard — The standard page that comes by default with the site.
  - **Configurable** — Configurable — The page created when the Configurable Self-Reg registration page type or the Login Discovery login page type is selected.
  - **Designer** — Designer — A custom page created using Experience Builder.
  - **Visualforce** — Visualforce — A custom page created using Visualforce.

### OverrideType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The name of the default page in the Experience Cloud site that you want to override with a custom page.`OverrideType` can take the following values:
- **Possible values:**
  - **LoginRequired** — LoginRequired
  - **ChangePassword** — ChangePassword
  - **ForgotPassword** — ForgotPassword
  - **SelfReg** — SelfReg
  - **Home** — Home

