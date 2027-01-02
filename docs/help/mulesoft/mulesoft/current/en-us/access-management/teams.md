---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a470429d1ce25ad311ce0559f115c7b333ddc3b61960bdbab8ccd6ad3c2291a
title: Using Teams to Manage User Permissions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/teams.md
canonical_url: https://docs.mulesoft.com/access-management/teams
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e4d70a025091a1dc9fa6c79538e897638e3766093dfe209d02ce97678858601f
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Using Teams to Manage User Permissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Teams feature to seamlessly manage user permissions and team membership as your organization
grows. Create groups of users and then assign the members of those groups selected permissions.
Teams have a cascading permissions structure, so managing users and permissions is scalable.

Adopting a team structure for your organization also enables you to share assets more easily. For
example, in Anypoint Exchange, you can share an asset with an entire team rather than having to
select each user individually.

As a root organization administrator, you can:

- Manage your organization from a simple, global view.

- Group users into teams to manage permissions and share assets.

- Assign both global and team-level permissions.

- Assign team maintainers to delegate management of team members and child teams.

- Manage user and team permissions across multiple business groups in one place.

## Permissions Structure

Teams are hierarchical, starting with the **Everyone at <Root Organization>** team, or the root
team, which contains all users who join your organization either via an invitation or SSO.

When you create teams, use a structure that reflects the structure of your organization so that you
can plan your teams and configure permissions according to member needs. For example, you can create
teams based on geographical regions or specific job functions.

When you’re planning your organization’s team structure, keep in mind that:

- All users in your organization belong to the **Everyone at <Root Organization>** team. When you
  configure permissions in your organization, assign only permissions you want every user in the
  root team to have.

- You can move teams within the hierarchy if the needs of your organization change.

- Teams names must be unique across your organization.

- Your organization can have up to 1000 teams.

- You can nest teams up to 10 levels, including the **Everyone at <Root Organization>** team.

- You can create teams without adding members.

- Every child team inherits permissions from its parent team. You can add permissions to the
  inherited set of permissions to give each child team more specialized permissions that reflect the
  team members’ responsibilities.

For an example of a teams structure applied across an organization, see
[Example Teams Structure](https://docs.mulesoft.com/access-management/teams-example).

## Grant Permissions to Individual Users

If you have the Organization Administrator permission, you can assign permissions to individual
users without assigning those users to a team. For more information about assigning permissions to
individual users, see [Grant Permissions and Roles to Users](https://docs.mulesoft.com/access-management/users#grant-user-permissions).

## See Also

- [Configure Teams](https://docs.mulesoft.com/access-management/configure-teams)

- [Example Teams Structure](https://docs.mulesoft.com/access-management/teams-example)

- [Inviting a User to Anypoint Platform](https://docs.mulesoft.com/access-management/users#inviting-a-user-to-anypoint-platform)

- [Grant Permissions and Roles to Users](https://docs.mulesoft.com/access-management/users#grant-user-permissions)

- [Map SSO Users to Teams](https://docs.mulesoft.com/access-management/map-users-roles-teams)
