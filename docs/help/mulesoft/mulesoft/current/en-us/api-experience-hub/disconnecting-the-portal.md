---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c240fe8b7f83a7781bfe649e6cd193f55b8291362c71b2aee9e913319c60483
title: Disconnecting the Portal
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/disconnecting-the-portal.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/disconnecting-the-portal
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7d37f71001eea88157ce736a68600be24a8ddfbcfb896500380ef858ae21e9b
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Disconnecting the Portal

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Platform can connect to only one Salesforce organization, and you can create only one
portal for that organization. To create a new portal, you must disconnect the current portal from
your Salesforce organization. This process unlinks Anypoint Platform from your Salesforce
organization. You can then link your Anypoint Platform account to a new Salesforce organization.

If you reconnect the portal (for example, after creating a new connection), you must reconfigure
SSO, republish all services to the portal, and reconfigure group mapping. There is no process to
restore the previous configuration automatically. Note that styling metadata is retained when
reconnecting to the same Salesforce organization.

There is no supported way to change the user who created the connection in API Experience Hub. To
assign the connection to a different user, you must disconnect and create a new connection. For more
information, see [Assigning Permissions](https://docs.mulesoft.com/api-experience-hub/assigning-permissions).

## Before You Disconnect

Disconnecting your portal removes artifacts from the API Experience Hub database and unlinks
Anypoint Platform from your Salesforce organization.

These artifacts are permanently removed from API Experience Hub:

- All published assets and their visibility settings

- All custom user groups

- All group mapping configurations (for both custom and default user groups)

- The Single Sign-On (SSO) configuration

Before you disconnect, record the following information so you can restore your portal configuration
after reconnecting:

1.  Record your published services and visibility settings.

    1.  From the **Catalog management** page, click the **Services in the portal** tab.

    2.  Record a list of all services in the portal.

        You must republish these services under the new connection.

    3.  For each service, record its visibility settings (including instance and user visibility per
        version) so you can restore them after reconnecting. For more information, see
        [Make Versions Visible](https://docs.mulesoft.com/api-experience-hub/managing-apis#make-versions-visible).

2.  Record your user groups information.

    1.  From the **User groups** page, record all user groups and their details (for example, group
        names and members).

        For more information, see [Manage User Groups](https://docs.mulesoft.com/api-experience-hub/managing-users#manage-user-groups).

    2.  For each group, record the corresponding identity provider name.

        You need this information when you re-enable SSO and reconfigure group mapping. For more
        information, see
        [managing-users.adoc#map-user-groups-to-external-identity-providers](https://docs.mulesoft.com/api-experience-hub/managing-users#map-user-groups-to-external-identity-providers)
        and [Configuring SSO](https://docs.mulesoft.com/api-experience-hub/configuring-sso).

## Disconnect the Portal

1.  From the **Manage your portal** page, click **Settings**.

2.  Click **Disconnect Salesforce Org**.

3.  To confirm, click **Disconnect Salesforce Org** in the message.

## See Also

- [Connecting to Salesforce](https://docs.mulesoft.com/api-experience-hub/connecting-to-salesforce)

- [Assigning Permissions](https://docs.mulesoft.com/api-experience-hub/assigning-permissions)

- [Catalog Management](https://docs.mulesoft.com/api-experience-hub/managing-apis)

- [Managing Users](https://docs.mulesoft.com/api-experience-hub/managing-users)
