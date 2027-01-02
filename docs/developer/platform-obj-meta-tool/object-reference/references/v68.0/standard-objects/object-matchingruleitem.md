---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0573c81b2979f6463479b7a3a3db7782193feddceab34d06dc08b1f0bc851f0b
title: MatchingRuleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-matchingruleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-matchingruleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2745c9b390179585d917abb020efc487b484509aba1f72aa88b00cb7cbf526cf
products:
  - Salesforce Platform
---
# MatchingRuleItem

Represents criteria used by a matching rule to identify duplicate records.

A matching rule item determines which field the matching rule uses to identify a duplicate record. It also determines the method used to compare value that two records have for the field. For example, a matching rule item might specify that the `Email` field values of two records must match exactly in order for the records to be considered duplicates.

When a matching rule has multiple matching rule items, it means that multiple fields must match in order for the records to be identified as dupcliates.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### BlankValueBehavior

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Specifies how blank fields affect whether the fields being compared are considered matches. Valid values are:

- `MatchBlanks`
- `NullNotAllowed` (default)
- **Possible values:**
  - **MatchBlanks** — MatchBlanks
  - **NullNotAllowed (default)** — NullNotAllowed (default)

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates which field to compare when determining if a record is similar enough to an existing record to be considered a match.

### MatchingMethod

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Defines how the fields are compared. Choose between the exact matching method and various fuzzy matching methods. Valid values are:

- `Exact`
- `FirstName`
- `LastName`
- `CompanyName`
- `Phone`
- `City`
- `Street`
- `Zip`
- `Title`

For details on each matching method, see “Matching Methods Used with Matching Rules” in the Salesforce Help.
- **Possible values:**
  - **Exact** — Exact
  - **FirstName** — FirstName
  - **LastName** — LastName
  - **CompanyName** — CompanyName
  - **Phone** — Phone
  - **City** — City
  - **Street** — Street
  - **Zip** — Zip
  - **Title** — Title

### MatchingRuleId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID for the matching rule.

This is a relationship field.
- **Relationship name:** MatchingRule
- **Relationship type:** masterdetail
- **Refers to:** [MatchingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-matchingrule.html)

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The order of the matching rule items for a matching rule.

## Usage

Use the Salesforce SOAP API to retrieve and view details about MatchingRule and MatchingRuleItem. Use the Salesforce Metadata API to create, update, or delete these objects.

