---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d8e682d3f5d7298e48b10c21031083cb38d68e6e6ff6b59ebd6d0b9916d216ee
title: Verify the Installation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/install-validate.md
canonical_url: https://docs.mulesoft.com/api-community-manager/install-validate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9526a185dd355358709464c5baef229b57c843b2506a1fbe27d12cb89073878b
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Verify the Installation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To verify your installation and configuration:

1.  Open the Salesforce App Launcher.

2.  Use the search bar to find and open **API Community Manager Diagnostics**.

3.  Check the information about your Salesforce organization in the **Organization** section.

    1.  Confirm that **Package Version** shows the version of your currently installed API Community
        Manager package.

    2.  Confirm that **Connectivity with Anypoint** shows the URL your API community uses to access
        Anypoint Platform and a green check.

        If **Connectivity with Anypoint** does not show the URL and a green check, perform the
        [prerequisite steps](https://docs.mulesoft.com/api-community-manager/installation-prerequisites) and then repeat the installation.

    3.  Confirm that **Cache** shows that the cache is configured.

        If **Cache** shows that the cache is not configured, [configure the platform cache](https://docs.mulesoft.com/api-community-manager/cache).

4.  Check the information about each of your communities in the **ACM Communities** section.

    Each community shows **Community status**, whether the community is **Public**, the **Published
    assets status**, and options to open the community or open Site Builder. If some of your
    communities are not public, or some of your communities are not yet implemented, then this
    information is visible here.

    If your list of communities is empty, [create a community](https://docs.mulesoft.com/api-community-manager/create-community).

5.  Open a community and verify that the API console is rendered correctly.

    1.  Add any of your Exchange APIs to your community.

    2.  In the Site Builder preview mode, navigate to the console.

    3.  Verify that the console is rendered correctly for your API.

![API console](/mulesoft/current/en-us/api-community-manager/_images/api-console.png)

If any of these checks is not successful, refer to the [Troubleshooting](https://docs.mulesoft.com/api-community-manager/troubleshooting) section.
