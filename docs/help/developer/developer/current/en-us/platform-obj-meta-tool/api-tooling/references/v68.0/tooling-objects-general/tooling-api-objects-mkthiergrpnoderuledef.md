---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c5809833e6d87a5a17438543f41711984137c086034c3a558c7f6c883e14a74
title: MktHierGrpNodeRuleDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-mkthiergrpnoderuledef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-mkthiergrpnoderuledef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 697e5e643b5b0958f2d4d50d656fe72f634a16f81a4d0b1ceb83abc44d6774c6
products:
  - Salesforce Platform
---

# MktHierGrpNodeRuleDef

Represents a rule for a node in a marketing hierarchy group. Based on the rule type, the rule defines the allowed parent node or the user, group, or profile that can create marketing programs. This object is available in API version 68.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### AppliesToId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the user, group, or profile that the rule grants access to create marketing programs and their related records for the related marketing hierarchy group node. This field applies when `RuleType` is `CreatePrograms`.

  This field is a polymorphic relationship field.

- **Relationship Name**: AppliesTo
- **Refers To**: Group, Profile, User

### AppliesToType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies whether the create-programs rule applies to a user, group, or profile. This field applies when `RuleType` is `CreatePrograms`.
- **Possible values**:

  - `Group`
  - `Profile`
  - `User`

### EligibleParentHierGrpNdId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the group node that is allowed as the parent. This field applies when `RuleType` is `AllowedParent`.

  This field is a relationship field.

- **Relationship Name**: EligibleParentHierGrpNd
- **Refers To**: MarketingHierarchyGroupNodeDef

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether this rule is active. Inactive rules are ignored by validation.
- **Default value**: `false`

### RelatedHierGroupNodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the marketing hierarchy group node that this rule applies to.

  This field is a relationship field.

- **Relationship Name**: RelatedHierGroupNode
- **Relationship Type**: Master-detail
- **Refers To**: MarketingHierarchyGroupNodeDef (the master object)

### RuleType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of rule.
- **Possible values**:

  - `AllowedParent`—The rule declares which group node is allowed as the parent of the related node.
  - `CreatePrograms`—The rule declares which user, group, or profile can create marketing programs and their related records for the related node.

### ValidationErrorMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The custom error message shown to the user when this rule is violated.
