---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dfee24827c95c5693e3bcff8146701936e057e52a1a03ba319b46c42db6d00cf
title: Catalog Management
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/managing-apis.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/managing-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c68a4e0a970a5556a5581a048128f38c27251f2ff8216fbbb4939a3f0ff6990a
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Catalog Management

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

From the **Catalog management** page, curate your portal by viewing information about an asset from
Exchange, adding or removing assets, and changing the visibility of a version.

The portal supports these service types:

- Agents

- AsyncAPI

- GraphQL

- gRPC

- HTTP

- LLM

- MCP server

- REST

- SOAP

The **Catalog management** page shows this information:

- **Services in the portal**

  Shows the services that have been added to your portal. Administrators can add only those services
  for which they have Exchange Viewer permission. For more information, see
  [Assigning Permissions](https://docs.mulesoft.com/api-experience-hub/assigning-permissions).

All administrators are automatically assigned the Exchange Viewer permission for all the services
added to the portal. By default, the visibility of the services is set to Administrators. The portal
administrator can change the visibility or remove services in the **Services in the portal** tab.

- **Services in Exchange**

  Shows the services that exist in your Exchange organization but haven’t been added to your portal.

## Opt in to Increase the Number of Services in the Portal

Enable portal scalability in the **Catalog management** page. Opt in once for maximum service
support in your portal. After enabling this option, you can’t revert to the portal version that
supports up to 350 services. New portals automatically scale to 7,000 services.

1.  Click **Learn more** from the sidebar in **Catalog management**.

2.  Select **I understand and want to enable scalability.** and click **Enable**.

## View Services in Exchange

You can view information about a service directly from Exchange to determine whether you want to add
the service in your portal.

From the **Services in Exchange** tab, select a service from the list and select **View in
Exchange**.

To filter services by categories and tags, select an option from the **Any category** or **Any tag**
dropdown and click **Apply**.

## Add Services from Exchange

Curate your portal in API Experience Hub by adding services from Exchange. You must have Services in
Exchange before you can add them to your portal. When adding services to the portal, the default
visibility is Administrator. You can change the visibility to include members or everyone. See
[Make Versions Visible](#make-versions-visible) for more information.

To add services to your portal:

1.  From the **Catalog management** page, select the **Services in Exchange** tab.

2.  To search for a service by name or description, enter the name or description into the
    **Search** bar.

3.  To filter services by categories and tags, select an option from the **Any category** or **Any
    tag** dropdown and click **Apply**.

4.  Locate the service in the list, click **\+ (Add to portal)**.

    The service displays in the list in the **Services in the portal** tab.

## Remove Services from the Portal

To remove services from your portal:

1.  From the **Catalog management** page, select the **Services in the portal** tab.

2.  To search for a service, enter the name, description, category, or tag keyword into the
    **Search** box.

3.  To filter services by categories and tags, select an option from the **Any category** or **Any
    tag** dropdown and click **Apply**.

4.  Locate the service in the list and click the trash can (Remove from portal).

5.  Click **Confirm**.

    In the **Services in the portal** tab, the service is removed from the list.

## Make Versions Visible

By default, when you add a new service, the minor version shared with an Administrator is the latest
version of the service. The instance visibility is set to Public instances. Only the instances that
are public in Exchange are available for end-users to request access to them.

You can manage which version of a service a user can view in your portal. You can set the visibility
to Administrators, Members and user groups, Guests, or None.

- Administrators

  Use this option if you want the version to be seen by the portal administrator only.

- Members

  Use this option if you want the version to be seen only by logged-in members or specific user
  groups.

- Guests

  Use this option if you want the version to be publicly available to anyone.

- None

  Select no users to hide the version from everyone.

If the visibility is Guests, Members, or user groups, consumer developers can see the new version in
the carousel of the portal.

To edit the user visibility that displays for a service:

1.  From the **Catalog management** page, select **Services in the portal**.

2.  To search for a service, enter the name, description, category, or tag keyword into the
    **Search** box.

3.  To filter services by categories and tags, select an option from the **Any category** or **Any
    tag** dropdown and click **Apply**.

4.  Locate the service in the list and click **Edit visibility**.

5.  Select an instance visibility option:

    - All instances - End-users can’t request access.

    - Public instances - End-users can request access.

6.  Expand an API version and select the users who can see the service.

7.  Click **Save**.

## Next Steps

From [User Management](https://docs.mulesoft.com/api-experience-hub/managing-users), you can view and manage users and access requests from guest
users.
