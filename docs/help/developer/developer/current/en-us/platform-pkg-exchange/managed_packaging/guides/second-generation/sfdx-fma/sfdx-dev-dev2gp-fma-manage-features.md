---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 095a661570d26dc8375e7e10595933a20384c9d56b7f0512bde864d5aaa8a722
title: Manage Features in Second-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-fma/sfdx-dev-dev2gp-fma-manage-features.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-fma-manage-features.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86a605da277fb63a2a4f08f65970512d0978426018f11143deeab0ce5c14f441
products:
  - AppExchange
---

# Manage Features in Second-Generation Managed Packages

Take the License Management App (LMA) a step further by extending it with the Feature Management App (FMA).

Here at Salesforce, we sometimes run pilot programs, like the one we ran when we introduced Feature Management. Sometimes we dark-launch features to see how they work in production before sharing them with you. Sometimes we make features available to select orgs for limited-time trials. And sometimes we want to track activation metrics for those features.

With feature parameters, we’re extending this functionality to you. Install the FMA in your License Management Org (LMO). The FMA extends the License Management App, and like the LMA, it’s a managed package.

**tip:** You can monetize specific features and easily create flexible pricing tiers for your 2GP packages by using permission set licenses. See [Use Permission Set Licenses to Sell Tier-Based Products](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-psl.html) and [Permission Set Licenses in 2GP: Enforce Tiered Access in Your Managed Package](https://salesforce.vidyard.com/watch/7ZmDrDfk3Nuwg78RDHa1WU)
for more information. See [sf-partner-solutions/dreamhouse-psl](https://github.com/sf-partner-solutions/dreamhouse-psl) in GitHub for a sample implementation.

- **[Feature Parameter Metadata Types and Custom Objects](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-fma-types-objects.md)**


    Feature parameters are represented as Metadata API types in your package metadata, as records of custom objects in your LMO, and as hidden records in your subscriber’s org.

- **[Set Up Feature Parameters](https://developer.salesforce.com/docs/platform/fma/pd-fma-feature-parameters-setup.md)**


    Set up the Feature Management App in your License Management Org, define feature parameters, and add them to your package.

- **[Use LMO-to-Subscriber Feature Parameters to Enable and Disable Features](https://developer.salesforce.com/docs/platform/fma/pd-fma-lmo-to-subscriber.md)**


    Feature parameters with a data flow direction value of `LMO to Subscriber` are writable at your end and read-only in your subscriber’s org. These feature parameters serve as permissions or limits. Use LMO-to-subscriber feature parameters to enable or disable new features or to control how many of a given resource your subscriber can use. Or, enable features for a limited trial period. Assign values to LMO-to-subscriber feature parameters by updating junction object records in your LMO, and then check those values in your code.

- **[Track Preferences and Activation Metrics with Subscriber-to-LMO Feature Parameters](https://developer.salesforce.com/docs/platform/fma/pd-fma-subscriber-to-lmo.md)**


    Use subscriber-to-LMO feature parameters to track feature activation in your subscriber’s org. Parameter values are assigned on the subscriber’s end and then sent to your LMO. To collect the values, update the feature parameters in your subscriber’s org using Apex code. Check with your legal team before obtaining activation metrics from your customers. Use activation metrics to collect only aggregated data regarding feature activation.

- **[Hide Custom Objects and Custom Permissions in Your Subscribers’ Orgs](https://developer.salesforce.com/docs/platform/fma/pd-fma-hide-custom-objects-permissions.md)**


    Occasionally, you want to include custom permissions or custom objects in a package but not show them to your subscribers. For example, if you're piloting a feature for a few select orgs, and want to hide custom permissions and custom objects related to the pilot feature.

- **[Best Practices for Feature Management](https://developer.salesforce.com/docs/platform/fma/fma-best-practices.md)**


    Here are some best practices when working with feature parameters.

- **[Considerations for Feature Management](https://developer.salesforce.com/docs/platform/fma/fma-considerations.md)**


    Keep these considerations in mind when working with feature parameters.
