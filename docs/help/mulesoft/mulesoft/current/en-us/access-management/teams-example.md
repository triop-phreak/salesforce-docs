---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 56c239044905030b815b817f6d7b3d87f17166312ae9bdbf04de18eb0a0a98c6
title: Example Teams Structure
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/teams-example.md
canonical_url: https://docs.mulesoft.com/access-management/teams-example
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32f9a05a64f3c08dc279d84ff325cc294e4d1950814a7bd501b45ac9dfd310c3
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Example Teams Structure

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Imagine that your organization, Acme, includes a team called Engineering that contains smaller teams
that focus on building specific components. The Identity and DevOps teams are specialized teams
within the larger Engineering team.

Using the Teams feature, you can structure your users and permissions in the following way:

![A diagram of a permission structure using the Teams feature](/mulesoft/current/en-us/access-management/_images/access-management-teams-hierarchy.png)

The user teams shown in the diagram are:

- Acme

  This team represents your organization and is the root team. Every user in your organization is a
  member of the root team. By default, the team’s name is Everyone at Acme. You can set your
  permissions so that all Acme users can easily collaborate within your organization by creating new
  projects in Anypoint Design Center and viewing assets in Anypoint Exchange. To do this, you must
  configure the following permissions for the Everyone at Acme team:

  - Design Center Developer

  - Exchange Viewer

- Engineering

  This is the first child team of the Everyone at Acme root team. The Engineering team includes all
  of Acme’s engineers, but it excludes Acme’s other members, such as the Marketing and Partner
  teams. The Engineering team inherits permissions from the Everyone at Acme team, and you can give
  it additional permissions as needed. You can set permissions that allow the members of the
  Engineering team to deploy code to preproduction environments such as sandbox and design, but you
  can exclude permissions to deploy to production. To do this, you must configure the following
  permissions for the Engineering team:

  - Deploy API Proxies (applicable to sandbox and design environments)

  - Design Center Developer

  - Exchange Viewer

- DevOps

  This team is one of two child teams under the Engineering team. The DevOps team is a group of
  specialized engineers who manage production code across all engineering teams. Unlike with the
  parent Engineering team, you can give the DevOps team permission to manage code in the production
  environment, rather than only in the preproduction branches. To do this, you must configure the
  following permissions for the DevOps team:

  - Deploy API Proxies (applicable to sandbox, design, and production environments)

  - Design Center Developer

  - Exchange Viewer

- Identity

  This team is one of two child teams under the Engineering team. The Identity team is responsible
  for managing projects, assets, and other materials in its designated business groups. As a child
  of the Engineering team, the Identity team can still deploy code to preproduction environments,
  but unlike members of DevOps, members of Identity don’t need to deploy to production. You can’t
  give this team permission to manage the entire organization, but you can give it permission to
  manage the Audit Log and Authentication service business groups by configuring the Administrator
  permission within the scope of the Audit Log and Authorization Service business groups. Combined
  with the inherited permissions from the Engineering team, the Identity team has these permissions:

  - Administrator (applicable to Audit Log and Authorization Service business groups)

  - Deploy API Proxies (applicable to sandbox and design environments)

  - Design Center Developer

  - Exchange Viewer

## See Also

- [Available Permissions by Product](https://docs.mulesoft.com/access-management/permissions-by-product)

- [Grant Permissions to Individual Users](https://docs.mulesoft.com/access-management/users#grant-user-permissions)

- [Teams](https://docs.mulesoft.com/access-management/teams)
