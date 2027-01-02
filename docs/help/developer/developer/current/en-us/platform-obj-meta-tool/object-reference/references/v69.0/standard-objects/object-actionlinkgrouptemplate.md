---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c2eac5e58e9f6103b6d434b1b41c837aff37bd7bd7e34b262027e19d5f1c728
title: ActionLinkGroupTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-actionlinkgrouptemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionlinkgrouptemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cfd0218659e44424ceb296ba3e235b736eb48025238b52a42675dba8a2e87df
products:
  - Salesforce Platform
---

# ActionLinkGroupTemplate

Action link templates let you reuse action link definitions and package and distribute action links. An action link is a button on a feed element. Clicking on an action link can take a user to another Web page, initiate a file download, or invoke an API call to an external server or Salesforce. Use action links to integrate Salesforce and third-party services into the feed. Every action link belongs to an action link group and action links within the group are mutually exclusive.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Only users with the “Customize Application” permission can modify or delete this object.

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The location of the action link group within the feed element. Values are:
- **Possible values:**
  - **Primary** — Primary — The action link group is displayed in the body of the feed element.
  - **Overflow** — Overflow — The action link group is displayed in the overflow menu of the feed element.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the action link group template to use in code.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### ExecutionsAllowed

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The number of times an action link can be executed. Values are:
- **Possible values:**
  - **Once** — Once — An action link can be executed only once across all users.
  - **OncePerUser** — OncePerUser — An action link can be executed only once for each user.
  - **Unlimited** — Unlimited — An action link can be executed an unlimited number of times by each user. If the action link’s `actionType` is `Api` or `ApiAsync`, you can’t use this value.

### HoursUntilExpiration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of hours from when the action link group is created until it's removed from associated feed elements and can no longer be executed. The maximum value is 8,760.

### IsPublished

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** If `true`, the action link group template is published. Action link group templates shouldn’t be published until at least one [ActionLinkTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionlinktemplate.md) is associated with it. Once set to `true`, this can’t be set back to `false`.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the `MasterLabel`.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the action link group template.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

## Usage

Define action link templates in Setup and use `ConnectApi` in Apex or Connect REST API to instantiate action links from the templates and to post feed elements with the action links.

If you delete a published action link group template, you delete all related action link information which includes deleting all action links that were instantiated using the template from feed items.

