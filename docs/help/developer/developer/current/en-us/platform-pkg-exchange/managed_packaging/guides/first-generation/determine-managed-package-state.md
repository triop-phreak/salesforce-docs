---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39b577e15edf8c31d7b1b84179e2114e8e0036ffb0ed67921f7a79c4fd298439
title: Plan the Release of First-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/determine-managed-package-state.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/determine-managed-package-state.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb5a82f28a6db38ccc824bf7c745f15b241ebf0b780fcd1d3827670bf5c77762
products:
  - AppExchange
---

# Plan the Release of First-Generation Managed Packages

Releasing a managed package is similar to releasing any other program in software development.

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

After you release a package by publishing it on AgentExchange, anyone can install it. So, plan your release carefully. Review the states defined in the following table to familiarize yourself with the release process. Salesforce automatically applies the appropriate state to your package and components depending on the upload settings you choose and where it is in the release process.

| State               | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Managed - Beta      | The package or component was created in the current Salesforce org and is managed, but it isn’t released because of one of these reasons: it hasn’t been uploaded, or it has been uploaded with the Managed - Beta option selected. This option prevents it from being published, publicly available on AgentExchange. The developer can still edit any component but the installer isn’t able to depending on which components were packaged. Don’t install a Managed - Beta package over a Managed - Released package. If you do, the package is no longer upgradeable and your only option is to uninstall and reinstall it. |
| Managed - Released  | The package or component was created in the current Salesforce org and is managed. It’s also uploaded with the Managed - Released option selected, indicating that it can be published on AgentExchange and is publicly available. After you’ve moved a package to this state, some properties of the components can’t be editable. This type of release is considered a major release.                                                                                                                                                                                                                                         |
| Patch               | If you must provide a minor upgrade to a managed package, consider creating a patch instead of a new major release. A patch enables a developer to change the functionality of existing components in a managed package. Subscribers experience no visible changes to the package. This type of release is considered a patch release.                                                                                                                                                                                                                                                                                          |
| Managed - Installed | The package or component was installed from another Salesforce org but is managed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Unmanaged (Legacy)  | The package hasn’t been converted into a managed package.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

A developer can refine the functionality in a managed package over time, uploading and releasing new versions as the requirements evolve. Updates can involve redesigning some of the components in the managed package. Developers can delete some, but not all, types of components in a Managed - Released package when upgrading it.
