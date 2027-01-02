---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db5ad771c6f3d2c3d2722bc2b760e68dfd049a9acf562e061d5a21ec6f0ff653
title: Enable External Access to a Trusted Anypoint Platform Organization
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/trusted-anypoint-platform-org.md
canonical_url: https://docs.mulesoft.com/access-management/trusted-anypoint-platform-org
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 53d35f7a3424dfe581e581f696e3e13506b5ea283b87068cb1350a5dbae09b44
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Enable External Access to a Trusted Anypoint Platform Organization

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To establish a connection to a trusted Anypoint Platform organization, both organizations must
reside in the same control plane, and trust must be established between organizations before
permissions can be granted. For the users of Organization A to share with the users of Organization
B, Organization A must list Organization B as a trusted organization, and Organization B must
likewise list Organization A. If either Organization A or Organization B removes the other, all
shared permissions are revoked.

Permissions shared between organizations are granted at the organization level. For example, if
Organization A grants Organization B permission to view an asset, it grants that permission to every
user in Organization B. Organization A does not receive any information about Organization B’s
users, sub-organizations, or internal layout.

## Add a New Trusted Organization

When you add a new organization to your external access configuration, you establish one half of a
trust relationship. After the other organization adds yours to its configuration, both organizations
can share permissions with each other.

To add an organization to your configuration, you must know its Anypoint Platform domain. Domains
are human-readable names that uniquely identify an Anypoint Platform organization. Ask the
administrators of the other organization what their domain is, and be prepared to share your domain
with them so they can add your organization to their list in return. You can view your
organization’s unique domain name in the **External Access** page in Access Management.

To add an external organization to your list of trusted organizations:

1.  From the **Access Management** home page, click the **External Access** tab.

2.  In the **External Access** page, click **Add organization**.

3.  Enter the unique domain name of the organization you want to share permissions with.

4.  Click **Add**.

## Remove a Trusted Organization

When you remove a trusted organization from your external access configuration, both organizations
lose all existing shared permissions. In addition, you cannot grant new permissions until you
reestablish the trust relationship.

To remove a trusted organization:

1.  From the **Access Management** home page, click the **External Access** tab.

2.  In the **External Access** page, select **…** next to the name of the organization you want to
    remove.

3.  Click **Remove organization**.

4.  Click **Yes, remove**.
