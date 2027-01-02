---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e69929d046ee07abfe0ddc79400a73847a8ab90dc8a6091fc2ea7ca05c6354c8
title: Configuring Permissions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/start-configure-permissions.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/start-configure-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ccfc236325be40125003d04013e306c9f41dd6c71a62127244ab7251208c3034
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Configuring Permissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Manage user access to Anypoint Code Builder and Anypoint Platform features. Use Access Management to
grant permissions directly to individual users or assign permissions to teams to which the users
belong.

## Required Permissions

These permissions are required:

- Set these [Anypoint Exchange permissions](https://docs.mulesoft.com/access-management/permissions-by-product#exchange) so
  that users can download and publish assets:

  - **Viewer**

  - **Creator**

- Set these
  [Runtime Manager permissions](https://docs.mulesoft.com/access-management/permissions-by-product#runtime-manager) to
  enable services related to CloudHub and CloudHub 2.0, such as deploying applications:

  - **Read applications**

  - **Create applications**

  - **Delete applications**

    To deploy a Mule application to Anypoint Platform Private Cloud Edition, package the application
    in Anypoint Code Builder and deploy the JAR from Runtime Manager on your Anypoint Platform
    Private Cloud Edition control plane. See
    [start-acb-pce.adoc#deploy-to-pce](https://docs.mulesoft.com/anypoint-code-builder/start-acb-pce#deploy-to-pce).

- Set the [Design Center Developer](https://docs.mulesoft.com/access-management/permissions-by-product#design-center)
  permission only if users design API specifications in Design Center.

  This permission isn’t required to design API specifications locally in Anypoint Code Builder.

For a complete list of permissions, including **Anypoint Code Builder Developer** and **Mule
Developer Generative AI User**, see
[Permissions by Product in Anypoint Platform](https://docs.mulesoft.com/access-management/permissions-by-product).

## Before You Begin

Log in to Anypoint Platform.

Show me how

- US cloud (non-EU host): [Anypoint Platform (US)](https://anypoint.mulesoft.com/login/)

- EU cloud (EU host): [Anypoint Platform (EU)](https://eu1.anypoint.mulesoft.com/login/)

If you do not have an Anypoint Platform account, you can sign up from one of the hosts.

## Grant Permissions to Users

To grant permissions to an individual user:

1.  In Anypoint Platform, navigate to **Access Management**.

    For the Anypoint Platform URL, see [Before You Begin](#before-you-begin).

2.  Assign [permissions](#permissions) to the user by following the steps in
    [Grant Permissions to Users](https://docs.mulesoft.com/access-management/users#grant-user-permissions).

The user can now develop using Anypoint Code Builder.

## Grant Permissions to Teams

To grant the permission to a team:

1.  In Anypoint Platform, navigate to **Access Management**.

    For the Anypoint Platform URL, see [Before You Begin](#before-you-begin).

2.  If you haven’t started using Teams in Access Management, click **Try New Features** > **Start
    Using These Features** to [opt in to Teams](https://docs.mulesoft.com/access-management/teams#opt-in-to-teams).

3.  Follow the steps in
    [Configuring Teams in Anypoint Platform](https://docs.mulesoft.com/access-management/configure-teams):

    - If necessary, create the team and add users.

    - Assign [permissions](#permissions) to the team.

The members of the team can now develop using Anypoint Code Builder.

## See Also

- [Anypoint Platform Business Groups](https://docs.mulesoft.com/access-management/business-groups)
