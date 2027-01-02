---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1c541ca10e5e16001fc1d422ed5f84e10cf45ae2768450babb0d0f4747b4606
title: CaseTeamTemplateMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-caseteamtemplatemember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseteamtemplatemember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32fe56c8ee2d5c70edb29eebf2b412df721c8e61d149f3e13866695e7519e275
products:
  - Salesforce Platform
---

# CaseTeamTemplateMember

Represents a member on a predefined case team, which is a group of users that helps resolve cases.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only users with read access to the Case object can access this object.

## Fields

### MemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user or contact who is a team member on a predefined case team.
- **Relationship name:** MemberId
- **Relationship type:** polymorphic

### TeamRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the predefined case team member's case team role.
- **Relationship name:** TeamRoleId
- **Relationship type:** relationship

### TeamTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the predefined case team's template.
- **Relationship name:** TeamTemplateId
- **Relationship type:** relationship

