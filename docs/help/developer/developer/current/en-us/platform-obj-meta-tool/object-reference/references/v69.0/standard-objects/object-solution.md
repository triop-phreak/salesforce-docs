---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9212212a2135c6a6e2c7e173e54351c1f9cc2cbac83b39164e144e361b99b13
title: Solution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-solution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 865a993db50cdd92758beb3569c4bfc61a1e239d56287c3d8213cbc2d55958b3
products:
  - Salesforce Platform
---
# Solution

Represents a detailed description of a customer issue and the resolution of that issue.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsHtml

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 10.0
- **Description:** Indicates whether the Solution is an HTML solution (`true`) or not (`false`).
- **Default value:** false

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 8.0
- **Description:** Read-only field that indicates whether a solution master has been updated since the translated version was created (`true`) or not (`false`). Note that this field does not appear in the page layout of master solutions.
- **Default value:** false

### IsPublished

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the Solution has been published (`true`) or not (`false`). A solution’s published state does not affect how it can be used, or whether you can query, update, or delete it. Label is **Public**. Prior to Spring ‘14, the label was **Visible in Self-Service Portal**
- **Default value:** false

### IsPublishedInPublicKb

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the Solution has been published as a Public Solution (`true`) or not (`false`). Label is **Visible in Public Knowledge Base**.

This field only applies to solutions, not articles in the public knowledge base.
- **Default value:** false

### IsReviewed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the Solution has been reviewed (`true`) or not (`false`). This flag can only be set indirectly via the `Status` picklist. Each predefined `Status` value implies an `IsReviewed` value. Label is **Reviewed**.
- **Default value:** false

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** ID of the master solution, if this is the translation of a master solution.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.html)

### SolutionLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 8.0
- **Description:** The language that the solution is written in, such as `French` or `Chinese (Traditional)`.

### SolutionName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. If a client application creates a new Solution and a value for this field is unspecified, a hyphen (-), the default value for this field, is used. Limit: 255 characters. Label is **Title**.

### SolutionNote

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The details of the Solution record. Limit: 32,000 characters. Label is **Solution Details**. If you have HTML Solutions enabled, any HTML tags used in this field are verified before the object is created or updated. If invalid HTML is entered, an error is thrown. Any JavaScript used in this field is removed before the object is created or updated.

SolutionNote operates as a special type of String. If you have HTML Solutions enabled, any HTML tags used in this field are verified before the object is created or updated. If invalid HTML is entered, an error is thrown. Any JavaScript used in this field is removed before the object is created or updated.

In the following example, when the Solution displays on a detail page, the SolutionNote field has H1 HTML formatting applied to it:

```
trigger t on Solution (before insert) {
 Trigger.new[0].SolutionNote ='<h1>hello</h1>';
}
```

In the following example, when the Solution displays on a detail page, the SolutionNote field only contains `HelloGoodbye`:

```
trigger t2 on Solution (before insert) {
Trigger.new[0].SolutionNote =
 '<javascript>Hello</javascript>Goodbye';
}
```

For more information, see [HTML Solutions Overview](https://help.salesforce.com/s/articleView?id=service.sol_html_def.htm&type=5) in Salesforce Help.

### SolutionNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** An identifying number that is assigned automatically when a solution is created. It can’t be set directly, and it can’t be modified.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. The status of the solution. Directly controls the `IsReviewed` value. To obtain the status values in the picklist, a client application can query the SolutionStatus.

### TimesUsed

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Number of times this solution has been used. Label is **Num Related Case**.

## Usage

Use this object to manage your organization’s solutions. Client applications can create, update, delete, and query Attachment records associated with a solution.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SolutionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 18.0.

- [SolutionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

