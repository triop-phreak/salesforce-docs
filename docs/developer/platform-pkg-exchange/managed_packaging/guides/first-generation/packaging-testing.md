---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88ee48a411f4df963c29b57971c29af65131012e78ffcb9bf8511b6e0571d7c1
title: Package and Test Your First-Generation Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ae8042fa440c5d5f9173f898caff5993a98642f9fd15e7342ec06e5da5783bd
products:
  - AppExchange
---

# Package and Test Your First-Generation Managed Package

Learn how to package, upload, and install a beta version of your first-generation managed package as part an iterative development approach. After your beta is up and running, learn how to test, fix, extend, and uninstall the package.

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

- **[Install a Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-install.md)**


    During the development and testing cycle, you might need to periodically install and uninstall packages before you install the next beta. Follow these steps to install a package.

- **[Install First-Generation Managed Packages Using Metadata API](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-api-introduction.md)**


    You can install, upgrade, and uninstall managed packages using the Metadata API, instead of the user interface. Automating these repeated tasks can help you can work more efficiently and speed up application development.

- **[Component Availability After Deployment](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-component-availability.md)**


    Many components have an **Is Deployed** attribute that controls whether they’re available for end users. After installation, all components are immediately available if they were available in the developer's organization.

- **[Install Notifications for Unauthorized Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-install-notification.md)**


    When you distribute a managed package that ISV Partner Program hasn’t authorized, we notify customers during the installation process. The notification is removed after the package is approved.

- **[Resolve Apex Test Failures](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/resolving-test-failures.md)**


    Package installs or upgrades may fail for not passing Apex test coverage. However, some of these failures can be ignored. For example, a developer might write an Apex test that makes assumptions about a subscriber's data.

- **[Run Apex on Package Install/Upgrade](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-post-install-script.md)**


    App developers can specify an Apex script to run automatically after a subscriber installs or upgrades a managed package. This script makes it possible to customize the package install or upgrade, based on details of the subscriber’s organization. For instance, you can use the script to populate custom settings, create sample data, send an email to the installer, notify an external system, or kick off a batch operation to populate a new field across a large set of data. For simplicity, you can only specify one post install script. It must be an Apex class that is a member of the package.

- **[Run Apex on Package Uninstall](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/apex-uninstall-script.md)**


    App developers can specify an Apex script to run automatically after a subscriber uninstalls a managed package. This script makes it possible to perform cleanup and notification tasks based on details of the subscriber’s organization. For simplicity, you can only specify one uninstall script. It must be an Apex class that is a member of the package.

- **[Uninstall a First-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-uninstall.md)**


    You can uninstall a first-generation managed package from an org using the Setup UI. When you uninstall a first-generation managed package, all components in the package, including any deprecated components that were previously associated with the package, are deleted from the org.
