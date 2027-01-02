---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c88b857e78103cbd30f32f2d3876067b0ca4daca999e7edde1fadb6a68510482
title: Push a Package Upgrade for Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-push-upgrade.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-push-upgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b23dc306832b6c9ba2b285d2176f06b4c2fb0c6dbabb7e61b6e57cf007a4e652
products:
  - Salesforce Platform
---

# Push a Package Upgrade for Unlocked Packages

Push upgrades enable you to upgrade packages installed in orgs, without asking org admins to install the upgrade themselves. You can choose which orgs receive a push upgrade, what version the package is upgraded to, and when you want the upgrade to occur. Push upgrades are particularly helpful if you need to push a change for a hot bug fix.

Use Salesforce CLI or SOAP API to initiate the push upgrade, track the status of each job, and review error messages if any push upgrades fail.

The CLI push upgrade commands are available to second-generation managed packages and unlocked packages. For unlocked packages, push upgrades are enabled by default.

| **Package Type** | **Push Upgrade using CLI?** | **Push Upgrade using API?** | **Push Upgrade using UI?** |
| ---------------- | --------------------------- | --------------------------- | -------------------------- |
| 2GP              | Yes                         | Yes                         | No                         |
| 1GP              | No                          | Yes                         | Yes                        |
| Unlocked         | Yes                         | Yes                         | No                         |

## Push Upgrade Considerations for Unlocked Packages

- You can include new and changed features, or remove features during a push upgrade.
- When a push upgrade is installed, the Apex in the package is compiled.
- You can use push upgrades even if the package version requires a password.

- **[Schedule a Push Upgrade Using CLI](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-push-upgrade-cli.md)**


    Use Salesforce CLI commands to schedule, abort, or view details about your push upgrade requests. Push upgrades let you upgrade second-generation managed packages installed in subscriber orgs, without asking customers to install the upgrade themselves.
