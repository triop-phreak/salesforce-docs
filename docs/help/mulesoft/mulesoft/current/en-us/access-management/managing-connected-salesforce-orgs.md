---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ae53391441ee6bfd2ab117f20cc3f3cc2790f0cd5b0d006f8012b9d2a18ac1ae
title: Managing Connected Salesforce Orgs
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/managing-connected-salesforce-orgs.md
canonical_url: https://docs.mulesoft.com/access-management/managing-connected-salesforce-orgs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c8c19519fb9e494ccc286a038a70b99bfde74ce15aeda36f80fcc4d1e8a4bb55
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Managing Connected Salesforce Orgs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

As an Anypoint Platform organization administrator, you can enable, remove, and repair connections,
and edit the name of Salesforce organizations.

## Enable the Connection in Anypoint Platform

Enable the connection to a Salesforce organization that has an established tenant relationship with
your Anypoint Platform organization.

> [!NOTE] Tenant relationships that are automatically provisioned for your Anypoint Platform
> organization are disabled until you enable them.

You can’t publish assets from Anypoint Platform to the Salesforce organization or use any of the
other features associated with the connected Salesforce organization until the connection is
enabled.

1.  Sign in to Anypoint Platform using an account that has the root Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  Select **Salesforce**.

    If your organization has at least one established tenant relationship with a Salesforce
    organization, a list of Salesforce orgs appears, showing the name, organization ID, and status
    of the tenant relationship connection.

4.  Click the **Actions** menu (**…​**) in the Salesforce organization to enable and select **Enable
    Org**.

5.  In **Enable Salesforce Org**, click **Enable**.

## Remove the Connection Between Anypoint Platform and Salesforce Organizations

When you remove the connection between your Anypoint Platform organization and Salesforce
organization, the Salesforce organization no longer appears in the list of connected organizations.
The connection still exists in the Salesforce organization until it’s removed by the Salesforce
organization administrator.

To reestablish the connection between Anypoint Platform and removed Salesforce organizations,
administrators with the appropriate permissions in both Anypoint Platform and Salesforce
organizations must recreate the connection.

### Remove a Connected Salesforce Org in Anypoint Platform

An Anypoint Platform organization administrator can remove the connection between their Anypoint
Platform organization and a connected Salesforce organization.

When you remove a connection to a Salesforce organization, any capabilities associated with the
Salesforce organization are removed.

To remove the connection to a Salesforce organization:

1.  Sign in to Anypoint Platform using an account that has the root Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  Select **Salesforce**.

4.  Click the **Actions** menu (**…​**) in the Salesforce organization to remove the connection from
    and select **Remove Salesforce Org**.

5.  In **Remove Salesforce Org**, click **Remove Org**.

### Remove a Connected Anypoint Platform Organization in Salesforce

A Salesforce organization administrator can remove the connection between an Anypoint Platform
organization and Salesforce organization using the Salesforce user interface.

To remove the connection to an Anypoint Platform organization in Salesforce:

1.  Log in to your Salesforce organization with your admin credentials.

2.  Go to **Setup**.

    ![Salesforce Setup menu with Setup selected](/mulesoft/current/en-us/access-management/_images/salesforce-setup.png)

3.  From **Setup**, in the Quick Find box, enter `MuleSoft`, and then select **MuleSoft > Anypoint
    Platform Setup**.

    > [!NOTE] If you don’t see **MuleSoft > Anypoint Platform Setup** in your Salesforce org,
    > contact Sales-Developer Support and provide your Salesforce org ID. Ask Support to turn on the
    > **Enable Flow API Actions** permission.

4.  In **Your connected Anypoint Platform Organization**, click **View Connection Info**.

5.  From **Go To Anypoint**, select **Remove connection**.

6.  In **Remove connection to Anypoint Platform**, click **OK**.

Alternatively, to temporarily prevent Anypoint Platform users from publishing assets to Salesforce
from the Anypoint Platform side, you can [disable](#enable-disable-connection) the connection
temporarily instead.

For more information about managing this relationship from the Salesforce user interface, see the
[Salesforce documentation](https://help.salesforce.com/s/articleView?id=platform.external_services_manage_your_mulesoft_anypoint_platform_connection.htm&type=5).

## Repair the Connection to a Salesforce Organization

If the Salesforce **My Domain** is changed in the connected Salesforce organization, you can
rediscover the Salesforce organization and repair the connection.

1.  Sign in to Anypoint Platform using an account that has the root Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  Select **Salesforce**.

4.  Click the **Actions** menu (**…​**) in the Salesforce organization and select **Repair Org
    Info**.

5.  Click **Repair** to rediscover the Salesforce organization.

## Edit the Salesforce Organization Name

You can edit the Salesforce organization display name in your Anypoint Platform organization. The
name of the Salesforce organization within Salesforce remains the same.

To edit a Salesforce organization name:

1.  Sign in to Anypoint Platform using an account that has the root Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  Select **Salesforce**.

4.  Click the **Actions** menu (**…​**) in the Salesforce organization and select **Edit Org Name**.

5.  Enter the name for the Salesforce organization and click **Save**.

    The Salesforce organization name appears in Anypoint Platform anywhere the organization is
    referenced.

## Copy Your Anypoint Platform Organization ID

1.  Sign in to Anypoint Platform using an account that has the root Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  Select **Salesforce**.

4.  Click the **Actions** menu (**…​**) and select **Get Anypoint Platform Organization ID**.

5.  Click **Copy**.

## See Also

- [Salesforce Organization Connections in Anypoint Platform](https://docs.mulesoft.com/access-management/trusted-salesforce-org)

- [Enable or Disable Capabilities for a Connected Salesforce Organization](https://docs.mulesoft.com/access-management/manage-capabilities)
