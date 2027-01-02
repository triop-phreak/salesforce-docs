---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87be7180733dc9a7a39d37e05fe7211ddbfc345bde898808cc2ebcdc561d5c81
title: Manage Licenses for Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc30b9b24f063611622d36920c37f8158f0e37cf744a4d228c97dd446730205b
products:
  - AppExchange
---

# Manage Licenses for Managed Packages

Use the License Management App (LMA) to manage leads and licenses for your AgentExchange solutions. By integrating the LMA into your sales and marketing processes, you can better engage with prospects, retain existing customers, and grow your ISV business. The LMA is a managed package that is installed in all partner business orgs (PBO) and includes custom objects that track details on packages, package versions, and licenses.

| Availability                                                              |
| ------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience            |
| Available in: **Enterprise**, **Performance**, and **Unlimited** Editions |

| I need to...                                      | Permissions                                                                                                                     | For details, see...                                                                                                                            |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Configure the LMA                                 | System Admin profile                                                                                                            | [Get Started with the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-setup.md)                                                                                    |
| Bill subscribers or monitor license expiration    | Object Permissions: Read                                                                                                        | [Lead and License Records in the LMA](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_terms_relationships.htm)    |
| Convert trial subscriptions into paying customers | Object Permissions: Edit                                                                                                        | [Modify a License Record](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_edit_license.htm)                       |
| Customize the LMO                                 | Object Permissions: Edit                                                                                                        | [Extend the LMA](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_extend.htm)                                      |
| Provision licenses to a subscriber                | Object Permissions: Edit                                                                                                        | [Modify a License Record](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_edit_license.htm)                       |
| Support subscribers with technical issues         | Various permissions (see [Assign Permissions to the Subscriber Support Console](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-subscriber-org-permissions.md) for details) | [Troubleshoot Subscriber Issues](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/lma_subscriber_support_overview.htm) |

**note:** The LMA is available only in English.

The LMA is available to eligible Salesforce partners. For more information on the Partner Program, including eligibility requirements, visit [https://partners.salesforce.com](https://partners.salesforce.com).

**tip:** You can monetize specific features and easily create flexible pricing tiers for your 2GP packages by using permission set licenses. See [Use Permission Set Licenses to Sell Tier-Based Products](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-psl.html) and [Permission Set Licenses in 2GP: Enforce Tiered Access in Your Managed Package](https://salesforce.vidyard.com/watch/7ZmDrDfk3Nuwg78RDHa1WU)
for more information. See [sf-partner-solutions/dreamhouse-psl](https://github.com/sf-partner-solutions/dreamhouse-psl) in GitHub for a sample implementation.

- **[Get Started with the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-setup.md)**


    To start managing leads and licenses with the License Management App (LMA), complete these installation and configuration steps.

- **[Lead and License Records in the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-terms-relationships.md)**


    Each time a customer installs your managed package, the License Management App (LMA) creates lead and license records.

- **[Modify a License Record](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-edit-license.md)**


    You can change a customer’s access to your offering by modifying a license record using the License Management App (LMA). For example, you can increase or decrease the number of seats included with a license or change the expiration date.

- **[Refresh Licenses for a Managed Package](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-refresh-licenses.md)**


    To sync all license records for a package across all subscriber installations, you refresh the license. Refreshing the license can also resolve discrepancies between the number of licenses in a subscriber’s org and the number displayed in the License Management App (LMA). Refreshing is required when you move the LMA to a different org.

- **[Extending the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-extend.md)**


    The License Management App (LMA) is a managed package that you can customize and extend. In addition to using the LMA to manage leads and licenses, many partners also integrate it into their existing business processes.

- **[Move the License Management App to Another Salesforce Org](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-change-org.md)**


    You can move an LMA to a different org, but your package and license records don’t automatically move with it. You must manually relink your packages and refresh the licenses.

- **[Troubleshoot the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-troubleshoot.md)**


    If you’re experiencing issues with the License Management App, review these troubleshooting tips.

- **[Best Practices for the License Management App](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-best-practices.md)**


    Follow these best practices when you use the License Management App (LMA).

- **[Troubleshoot Subscriber Issues](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-subscriber-support-overview.md)**


    Use the Subscriber Support Console to access information about your subscribers. Subscribers can also grant you login access to troubleshoot issues directly within your app. After you’re granted access, you can log in to the subscriber’s org and view their configuration and data to troubleshoot and resolve issues.
