---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 938cadc9281e4a8a560209d89e80d3e32bdc810b934bb07df5c095baf75eb7cb
title: BriefcaseRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-briefcaserule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaserule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05376e7f7bd41a294a40d30d37b93150811406a7d748e283d27ad9b7bd364669
products:
  - Salesforce Platform
---

# BriefcaseRule

Represents a rule that specifies records for a briefcase definition.

## Version

Introduced in API version 50.0.

## Special Access Rules
- This object is read-only.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### BriefcaseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the briefcase definition. Label is **Briefcase Definition ID**.

This field is a relationship field.
- **Relationship name:** Briefcase
- **Relationship type:** masterdetail
- **Refers to:** [BriefcaseDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcasedefinition.html)

### FilterLogic

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The filter logic for record selection, for example, `1 AND 2` where 1 and 2 correspond to filter 1 and filter 2. Filter logic operators include `AND` and `OR`. Limited to 255 characters. Label is **Filter Logic**.

### IsAscendingOrder

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the records should be sorted in ascending order. Label is **Ascending**.

### ListViewId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** ListView
- **Relationship type:** relationship
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### OptionsIsRelatedFilesRule

- **Type:** boolean
- **Properties:** Filter
- **Description:** Indicates whether the briefcase rule is part of a hierarchical set of rules that configure the offline priming of file attachments. Available only for the Offline App (Salesforce Mobile App Plus).

### OrderBy

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Description:** The field to order the records by, which determines how the records can be sorted. For example, `AccountName` or `CreatedBy`. Label is **Order By**.

### ParentRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The ID of the parent rule of this briefcase rule. This field is a relationship field.
- **Relationship name:** ParentRule
- **Relationship type:** relationship
- **Refers to:** [BriefcaseRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaserule.html)

### QueryScope

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. A group of records to restrict the scope of this rule.

The default value is `everything` (All Records). The value `assignedToMe` is available only for the `ServiceAppointment` object.
- **Possible values:**
  - **assignedToMe** — assignedToMe
  - **everything** — everything
  - **mine** — mine

### RecordLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The record limit for the object. The recommended number for record limit is up to 500 records per object for optimal performance. The maximum number is 2000. Label is **Limit**.

### RecordLimitDist

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0

### RelationshipField

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 52.0
- **Description:** The Salesforce object field that relates the briefcase rule to another briefcase rule. For example, an Account rule can be related to a Contact rule using the Account ID object field. In this example, the value for the briefcase rule's `RelationshipField` is `AccountID`.

### RelationshipType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The relationship of the briefcase rule to another briefcase rule.
- **Possible values:**
  - **ParentToChild** — ParentToChild
  - **ChildToParent** — ChildToParent

### TargetEntity

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The standard object, custom object, or custom metadata type that the briefcase rule selects records from. The UI label is **Target Object**.

