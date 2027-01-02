---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3220583831ac961031fed1b7369c9ea4098d2119d1febb7030521b0388079a7d
title: Push a Package Upgrade for Second-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/push-upgrade-intro-2gp.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/push-upgrade-intro-2gp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac822807aa9c3f32b7c084b4c38707cff7f6a8b79456c41c758678e0c91b1604
products:
  - AppExchange
---

# Push a Package Upgrade for Second-Generation Managed Packages

Push upgrades enable you to upgrade second-generation managed packages installed in subscriber orgs, without asking customers to install the upgrade themselves. You can choose which orgs receive a push upgrade, what version the package is upgraded to, and when you want the upgrade to occur. Push upgrades are helpful if you need to push a change for a hot bug fix.

Use Salesforce CLI or SOAP API to initiate the push upgrade, track the status of each job, and review error messages if any push upgrades fail.

The push upgrade feature is only available to first- and second-generation managed packages that have passed the AgentExchange security review. The CLI push upgrade commands are available to second-generation managed packages and unlocked packages. To enable push upgrades for your managed package, log a case with [Salesforce Partner Support](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pkg2-feature-enablement.md). For details on the security review process, see [Pass the AgentExchange Security Review](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_guidelines.htm) in the _ISVforce Guide_.

| **Package Type** | **Push Upgrade using CLI?** | **Push Upgrade using API?** | **Push Upgrade using UI?** |
| ---------------- | --------------------------- | --------------------------- | -------------------------- |
| 2GP              | Yes                         | Yes                         | No                         |
| 1GP              | No                          | Yes                         | Yes                        |
| Unlocked         | Yes                         | Yes                         | No                         |

## Push Upgrade Considerations for Second-Generation Managed Packages

- You can push upgrades to packages that have passed AgentExchange security review only.
- The same manageability rules for package version upgrades are applicable to push upgrades.
- When a push upgrade is installed, the Apex in package is compiled.
- Push upgrades can be used even if the package version requires a password.

- **[Schedule a Push Upgrade Using CLI](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/push-upgrade-cli.md)**


    Use Salesforce CLI commands to schedule, abort, or view details about your push upgrade requests. Push upgrades let you upgrade second-generation managed packages installed in subscriber orgs, without asking customers to install the upgrade themselves.

- **[Schedule a Push Upgrade Using SOAP API for First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/push-upgrade-use-api.md)**


    After you’ve created an updated version of your package, you can automatically deploy it to customers using a push upgrade.

- **[Enable a Package Subscriber to Restrict Push Upgrades](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/push-upgrade-customized.md)**


    In certain scenarios, a Salesforce customer may require the ability to block push upgrades of managed packages that they have installed in their org. Customized push upgrades let Salesforce Partners give customers the ability to restrict push upgrades to a specific customer org for a specific package.

- **[Assign Access to New and Changed Features in First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/push-upgrade-assigning-access.md)**


    Determine how to provide existing non-admin users access to new and changed features. By default, any new components included in the push upgrade package version are assigned only to admins.

- **[Sample Post Install Script for a Push Upgrade](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/push-upgrade-post-install-script.md)**


    Automate the assignment of new components to existing users of a package for first- and second-generation managed packages.

- **[Push Upgrade Best Practices](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/push-upgrade-best-practices.md)**


    Push Upgrade is one of the most powerful features we provide to our partners. Pushing an upgrade without proper planning and preparation can result in significant customer satisfaction issues. Here are some best practices to consider.
