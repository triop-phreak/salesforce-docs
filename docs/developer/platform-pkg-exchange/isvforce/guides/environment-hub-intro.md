---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be286aad66601b4bfc409a94d1965ffd7fd65adc9c08b4950bcb04d8cb114959
title: Manage Orgs with Environment Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccc0e0a58098d3d4fc178b0816fff619d39c320dbd5c72b6835c4a27d67175c9
products:
  - AppExchange
---

# Manage Orgs with Environment Hub

The Environment Hub lets you connect, create, view, and log in to Salesforce orgs from one location. If your company has multiple environments for development, testing, and trials, the Environment Hub lets you streamline your approach to org management.

|Required Editions|
|-----------------|
|Available in: Lightning Experience and Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5))|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

From the Environment Hub, you can:

-   Connect existing orgs to the hub with automatic discovery of related orgs.
-   Create standard and partner edition orgs for development, testing, and trials.
-   View and filter hub members according to criteria that you choose, like edition, creation date, instance, origin, and SSO status.
-   Create single sign-on (SSO) user mappings for easy login access to hub members.

Each hub member org corresponds to an EnvironmentHubMember object. EnvironmentHubMember is a standard object, similar to Accounts or Contacts, so you can use the platform to extend or modify the Environment Hub programmatically. For example, you can create custom fields, build record-triggered flows with Flow Builder, or define user mappings and enable SSO using the API for any hub member org.

