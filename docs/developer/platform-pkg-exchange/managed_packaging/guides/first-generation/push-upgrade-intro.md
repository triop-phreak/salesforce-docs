---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f05b503c2fb53af3b6da0b38916c1fd61a9e2fb4ba174834b2ea56cdfc69332e
title: Push Package Upgrades to Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/push-upgrade-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49f296cda9b845fa67f67e34f1970ab801d31cd3254ae943182a9001dad45eae
products:
  - AppExchange
---

# Push Package Upgrades to Subscribers

A push upgrade is a method of automatically upgrading your customers to a newer version of your package. This feature can be used to ensure that all your customers are on the same or latest version of your package. You can push an upgrade to any number of organizations that have installed your managed package.

A package subscriber doesn’t need to do anything to receive the push upgrade. The only indication a subscriber receives after a successful push upgrade is that the package’s Version Number on the Package Detail page has a higher value. The developer initiating the push resolves upgrades that fail.

Use the Push Upgrade Exclusion List to exclude specific subscriber orgs from a push upgrade. You can specify up to 500 comma-separated org IDs.

Push upgrades minimize the potential risks and support costs of having multiple subscribers running different versions of your app. You can also automate many post-upgrade configuration steps, further simplifying the upgrade process for your customers.

The push upgrade feature is only available to first- and second-generation managed packages that have passed the AgentExchange security review. To enable push upgrades for your managed package, log a support case in the [Salesforce Partner Community](https://partners.salesforce.com/). For details on the security review process, see [Pass the AgentExchange Security Review](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_guidelines.htm) in the _ISVforce Guide_.

- **[Push Upgrades](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-push-about.md)**

- **[Push Upgrade Best Practices](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-best-practices.md)**


    Push Upgrade is one of the most powerful features we provide to our partners. Pushing an upgrade without proper planning and preparation can result in significant customer satisfaction issues. Here are some best practices to consider.

- **[Assign Access to New and Changed Features in First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-assigning-access.md)**


    Determine how to provide existing non-admin users access to new and changed features. By default, any new components included in the push upgrade package version are assigned only to admins.

- **[Sample Post Install Script for a Push Upgrade](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-post-install-script.md)**


    Automate the assignment of new components to existing users of a package for first- and second-generation managed packages.

- **[Scheduling Push Upgrades](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-scheduling.md)**


    After you’ve created an updated version of your package, you can automatically deploy it to customers using a push upgrade.

- **[Enable a Package Subscriber to Restrict Push Upgrades](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/push-upgrade-customized.md)**


    In certain scenarios, a Salesforce customer may require the ability to block push upgrades of managed packages that they have installed in their org. Customized push upgrades let Salesforce Partners give customers the ability to restrict push upgrades to a specific customer org for a specific package.
