---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ad408e2f01f1d601ca7337eb8d939909451a2f7d5bb21ec519c00dac28743f4
title: CaseTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-caseteammember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82615574ccc2870b44f12ad94902382e3827f8ba5c9981ed62bab4669e24218c
products:
  - Salesforce Platform
---

# CaseTeamMember

Represents a case team member, who works with a team of other users to help resolve a case.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with read access to the Case object can access this object.
- Queries return CaseTeamMember records only for Cases the user can access. Fields on the parent Case are available through the `Parent` relationship only for those Cases.
- When accessing from Apex code, use the `WITH USER_MODE` clause to enable field-level and object-level security permissions checking for `SOQL SELECT` queries, including subqueries and cross-object relationships. See [Enforce User Mode for Database Operations](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm).

## Fields

### MemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user or contact who is a member on a case team.

This is a polymorphic relationship field.
- **Relationship name:** Member
- **Relationship type:** polymorphic
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the case with which the case team member is associated.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### TeamRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the case team role with which the case team member is associated.
- **Relationship name:** TeamRole
- **Relationship type:** relationship
- **Refers to:** [CaseTeamRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamrole.html)

### TeamTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the predefined team with which the case team member is associated.
- **Relationship name:** TeamTemplate
- **Relationship type:** relationship
- **Refers to:** [CaseTeamTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplate.html)

### TeamTemplateMemberId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the team member included in a predefined case team.
- **Relationship name:** TeamTemplateMember
- **Relationship type:** relationship
- **Refers to:** [CaseTeamTemplateMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplatemember.html)

