---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7831cc01912c7a11972d5923a0d17e3340ea83787444ea54f10555f2d7844234
title: Update Anypoint Studio, Mule Runtime, and MUnit with Update Sites
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/studio-update-sites.md
canonical_url: https://docs.mulesoft.com/studio/studio-update-sites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7caf7b84592427b3e17707b784902e7f4206edd42c55d9201aeb61ca5db4dcc5
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Update Anypoint Studio, Mule Runtime, and MUnit with Update Sites

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio uses update sites to update both itself and embedded versions of Mule runtime engine
and MUnit.

> [!NOTE] Corrupted files or incompatible dependencies often cause Studio update errors. To ensure
> stability and avoid residual configuration issues, perform a clean installation of the latest
> Studio version.

## Access an Update Site

1.  Navigate to **Help** > **Install New Software**.

2.  In the **Work with** field, select one of the update sites.

### Add Additional Update Sites

To add a new update site for installing additional components to Studio:

1.  Navigate to **Help** > **Install New Software**.

2.  Click **Add**.

3.  In **Name**, add a name to identify the update site.

4.  In **Location**, type the URL of the update site.

5.  Click **OK**.

### Add a Local Update Site

To add a local update site ensure that your update site is a JAR or ZIP file format and complete
these steps:

1.  Navigate to **Help** > **Install New Software**.

2.  Select **Add**.

3.  In **Location**, select **Archive**.

4.  Select the ZIP or JAR file of your update site.

5.  In **Name**, add a name to identify the update site.

6.  Select **OK**

7.  Follow the instructions that appear to complete the update site installation.

## Allow Connection to Update Site Through Firewall

If you’re on a network that has firewall restrictions, you must allow the URLs of the update sites
to download extensions:

1.  Navigate to **Help** > **Install New Software**.

2.  Click **Manage**. The list of available software is shown.

3.  Add the URLs from the **Location** column to your firewall list of allowed URLs.

## See Also

- [Configure Anypoint Platform Credentials](https://docs.mulesoft.com/studio/set-credentials-in-studio-to)

- [Add Modules to Your Project](https://docs.mulesoft.com/studio/add-modules-in-studio-to)
