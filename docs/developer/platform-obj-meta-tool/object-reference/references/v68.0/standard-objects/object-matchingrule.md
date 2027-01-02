---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 625e8e70be03049894a4f9df2ef1fad4cdbd40ffc97e0b02630119547ad24090
title: MatchingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-matchingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-matchingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3589cc9e824e0c8495427bea64413c2396e5a55ba65a115a7247014a30d0fd58
products:
  - Salesforce Platform
---
# MatchingRule

Represents a matching rule that is used to identify duplicate records.

A matching rule compares field values to determine whether a record is similar enough to existing records to be considered a duplicate. For example, a matching rule can specify that if the `Email` and `Phone` values of two records match exactly, the records are possible duplicates. Your organization uses matching rules with duplicate rules to define what happens when duplicates are identified.

If the rule is for a Person Account, `SobjectSubType` is automatically set to `PersonAccount`.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### BooleanFilter

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies filter logic conditions.

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the matching rule.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name for the matching rule.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language selected for your organization.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the matching rule.

### MatchEngine

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The match engine used by the matching rule.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix for matching rules for your organization.

### RuleStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. The activation status of the matching rule. Values are:

- `Inactive`
- `Deactivating`
- `DeactivationFailed`
- `Active`
- `Activating`
- `ActivationFailed`

  **important:** The only valid values you can declare when deploying a package are `Active ` and ` Inactive`.

### SobjectSubtype

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 39.0
- **Description:** Read-only. Indicates if the matching rule is defined for the `Person` subtype of `Account`.

If the rule is for a Person Account, `SobjectSubType` is automatically set to `PersonAccount`.
- **Possible values:**
  - **PersonAccount** — PersonAccount
  - **None** — None

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The object for the matching rule.

## Usage

Use the Salesforce API to retrieve and view details about MatchingRule and MatchingRuleItem. Use the Salesforce Metadata API to create, update, or delete these objects.

