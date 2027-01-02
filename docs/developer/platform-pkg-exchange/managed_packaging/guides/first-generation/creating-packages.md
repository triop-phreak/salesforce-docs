---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9b931db2702416efb7247eb50994f5c48c1df422687c37efa000932a0b42629
title: Create a First-Generation Managed Package Using a UI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/creating-packages.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/creating-packages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16a5b596695b65168f823fb15bafcdedb92bae1aeb349de3e5495e99c4d8d783
products:
  - AppExchange
---

# Create a First-Generation Managed Package Using a UI

If your goal is to build an app and distribute it on AgentExchange, you use managed packages to do both. Packaging is the container that you fill with metadata, and it holds the set of related features, customizations, and schema that make up your app. A package can include many different metadata components, and you can package a single component, an app, or library.

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

| User Permissions Needed |                             |
| ----------------------- | --------------------------- |
| To create packages:     | Create AppExchange Packages |

1.  From Setup, in the Quick Find box, enter `Package Manager`, and then select **Package Manager**.

2.  Click **New**.

3.  Enter a name for your package. You can use a different name than what appears on AgentExchange.

4.  From the dropdown menu, select the default language of all component labels in the package.

5.  (Optional) Choose a custom link from the Configure Custom Link field to display configuration information to installers of your app. You can select a predefined custom link to a URL that you’ve created for your home page layouts; see the [Configure Option](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/develop-documentation.md). The custom link appears as a **Configure** link within Salesforce on AgentExchange Downloads page and app detail page of the installer's organization.

6.  (Optional) In the Notify on Apex Error field, enter the username of the person to notify if an uncaught exception occurs in the Apex code. If you don’t specify a username, all uncaught exceptions generate an email notification that is sent to Salesforce. This option is only available for managed packages.

7.  (Optional) In the Notify on Packaging Error field, enter the email address of the person who receives an email notification if an error occurs when a subscriber’s attempt to install, upgrade, or uninstall a packaged app fails. This field appears only if packaging error notifications are enabled. To enable notifications, [contact Salesforce Partner Support](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/pkg2_feature_enablement.htm).

8.  (Optional) Enter a description that describes the package. You can change this description before you upload it to AgentExchange.

9.  (Optional) Specify a post install script. You can run an Apex script in the subscriber organization after the package is installed or upgraded. For more information, see [Running Apex on Package Install/Upgrade](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-post-install-script.md).

10. (Optional) Specify an uninstall script. You can run an Apex script in the subscriber organization after the package is uninstalled. For more information, see [Running Apex on Package Uninstall](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script.md).

11. Save your work.

- **[What Are Beta Versions of Managed Packages?](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-about-beta-packages.md)**


    A beta package is an early version of a managed package. The purpose of a beta package is to allow the developer to test their application in different Salesforce orgs and to share the app with a pilot set of users for evaluation and feedback.

- **[Create a Beta Package for First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-upload-beta.md)**


    Follow this procedure to create and upload a beta package through the UI. (You can also upload a package using the Tooling API. For sample code and more details, see the PackageUploadRequest object in the *Tooling API Developer Guide*.)

- **[Create and Upload a First-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/uploading-packages.md)**


    Use the following procedure to create and upload a managed package through the UI. You can also upload a package using the Tooling API. For sample code and more details, see the PackageUploadRequest object in the *Tooling API Developer Guide*.

- **[Publish Extensions to Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/publish-extensions.md)**


    An extension is any package, component, or set of components that adds to the functionality of a managed package. An extension requires that the base managed package is installed in the org. For example, if you have built a recruiting app, an extension to this app can include a component for performing background checks on candidates.

- **[View Package Details in First-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/isv-viewing-package-details.md)**


    From Setup, enter `Packages` in the Quick Find box, then select **Packages**. Click the name of a package to view its details, including added components, whether it’s a managed package, whether the package has been uploaded, and so on.

- **[Notifications for Package Errors](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-notification.md)**


    Accurately track failed package installations, upgrades, and uninstallations in subscriber orgs with the Notifications for Package Errors feature. Proactively address issues with managed and unmanaged packages and provide support to subscribers so that they can successfully install and upgrade your apps.
