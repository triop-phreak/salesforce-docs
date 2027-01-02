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
        [prerequisite steps](installation-prerequisites) and then repeat the installation.

    3.  Confirm that **Cache** shows that the cache is configured.

        If **Cache** shows that the cache is not configured, [configure the platform cache](cache).

4.  Check the information about each of your communities in the **ACM Communities** section.

    Each community shows **Community status**, whether the community is **Public**, the **Published
    assets status**, and options to open the community or open Site Builder. If some of your
    communities are not public, or some of your communities are not yet implemented, then this
    information is visible here.

    If your list of communities is empty, [create a community](create-community).

5.  Open a community and verify that the API console is rendered correctly.

    1.  Add any of your Exchange APIs to your community.

    2.  In the Site Builder preview mode, navigate to the console.

    3.  Verify that the console is rendered correctly for your API.

![API console](_images/api-console.png)

If any of these checks is not successful, refer to the [Troubleshooting](troubleshooting) section.
