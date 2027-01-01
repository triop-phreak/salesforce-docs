---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d757afb541875e5e5dc030470745129673240b32e1097b2f7305a2598858277
title: Considerations for Enhanced Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_enhanced_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fb25ef615674fef265a133f106af90f57f082b7e15c0f595db54f4b561082fd
description: Before you enable and deploy enhanced domains, understand the prerequisites. Learn about how URLs, including public-facing URLs, change across your org with enhanced domains. Review recommendations for preserving access to your org during the change, learn about redirections, and understand how enhanced domains improve your Experience Cloud sites.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Enhanced Domains

Before you enable and deploy enhanced domains, understand the prerequisites. Learn about how URLs, including public-facing URLs, change across your org with enhanced domains. Review recommendations for preserving access to your org during the change, learn about redirections, and understand how enhanced domains improve your Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

## Enforcement

Enhanced domains were enforced in Winter ’24. For more information, see [Enhanced Domains Timeline](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&release=264.0.0&type=5 "To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL.").

The information in this topic is designed to assist customers who continue to test after deploying enhanced domains.

## Plan Your My Domain Change

When you deploy enhanced domains, the URLs that Salesforce hosts for your org change. These changes require planning, coordination, and testing. For high-level steps, recommendations, and checklists, see [Plan for a My Domain Change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan.htm&release=264.0.0&type=5 "Whether you change your My Domain to update your brand, to adopt enhanced domains, or to enable partitioned domains, the URLs that Salesforce hosts for your org change. Those changes can have a large impact, and making the required updates can seem like a daunting project. To make the process as smooth as possible for you, your users, and your customers, review the high-level steps, the recommended practices, and how to reduce the impact on your users and customers.").

## Preserve Access to Your Org

When you deploy enhanced domains, the login URLs for your sites change. Your My Domain login URL changes when you deploy enhanced domains in a sandbox. Enhanced domains don’t change your My Domain login URL in production unless you also change your My Domain name or suffix.

When your My Domain login URL or site URL changes, authentication methods such as SSO and multi-factor authentication (MFA) can stop working. Before you deploy a change to your My Domain, [preserve access](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_change_preserve_access.htm&release=264.0.0&type=5 "When your My Domain or site login URL changes, two multi-factor authentication (MFA) verification methods stop working: built-in authenticators and security keys. Without those methods, single sign-on (SSO) can also stop working. To preserve admin access to Salesforce and prevent end-user frustration, verify your backup authentication methods. In preparation for your My Domain change, determine the post-deployment steps to reestablish authentication for your org, including resetting the affected verification methods for your users.") for your users and admins.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important If you don’t follow this guidance before you deploy a change to your My Domain login URL, you can be locked out of your Salesforce org.

## URL Changes

When you deploy enhanced domains, all URLs across your org contain your company-specific My Domain name, including Experience Cloud sites and Salesforce sites. Also, your URLs don’t change when your org is moved to another Salesforce instance.

If your org was created before October 2020, you didn’t get a My Domain by default. In that case, your users accessed Salesforce with URLs that contained your instance name but not your My Domain name. If you hard-coded any of those old URLs in your org, update them to the enhanced domain format.

For a full list of enhanced domain URL formats and tables listing the changed formats when you deploy enhanced domains, see [My Domain URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_app_url_changes.htm&release=264.0.0&type=5 "Your My Domain name is a subdomain used in login URL and application URLs across your Salesforce org, including sites and Visualforce pages. Understand what determines your org’s URL formats and the structure of those formats.").

Because your org’s URLs change, we recommend that you test your org’s functionality in a sandbox with enhanced domains before you deploy this feature in production. Pay particular attention to customizations that reference your old URLs. Note the changes required to complete successful tests, then use that list when deploying your My Domain with enhanced domains in production. For more information and guidance on the areas to update, see [Update Your Org and Test My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_deploy_update_test.htm&release=264.0.0&type=5 "Before you deploy a change to your My Domain, work with your users to preserve their login access to your org. To test My Domain changes, deploy the change in a sandbox. If your My Domain login URL or site URL changes, update authentication. Review and make the required updates to support the new domains. Then test access to your org and your functional workflows in Salesforce. After you complete testing in a sandbox, use the same process to update your production org. Finally, update redirection behavior for your old URLs.").

## Differences Between Sandbox and Production

When you deploy enhanced domains, your production My Domain login URL format, `MyDomainName.my.salesforce.com`, doesn’t change unless you also change your My Domain name or suffix. However, many other URLs change.

When you enable enhanced domains in a sandbox, the word “sandbox” is added to all My Domain URLs, including the org’s My Domain login URL: `MyDomainName--SandboxName.sandbox.my.salesforce.com`. Similarly, the URL for your Lightning pages also changes in a sandbox, but not in production.

Therefore, some changes are required in your sandbox to test enhanced domains that aren’t required in production unless you also change your My Domain name or suffix. The changes that apply only when your My Domain login URL changes are called out on [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs."). If you deploy enhanced domains in production without changing your My Domain name or suffix, those tasks don’t apply.

## Changes to Public-Facing URLs

When you deploy enhanced domains, the URLs for your Experience Cloud sites and Salesforce Sites change. With enhanced domains, these URLs include your My Domain name. For this change, there are two important considerations.

- Your My Domain name is now externally exposed. If Experience Cloud sites or Salesforce Sites are enabled, the default Salesforce URL contains your My Domain name. For example, `MyDomainName.my.site.com` for Experience Cloud sites. If your current My Domain name reflects an internal-only brand, you have two options.
    - (Recommended.) Use a custom domain such as www.externalbrandname.com to serve the Experience Cloud site or Salesforce Site. For more information, see [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US).
    - Rename your My Domain so that it reflects your external brand when you deploy enhanced domains. Renaming your My Domain changes your login URL and other URLs that Salesforce hosts for your org.
- These URLs can be used outside of Salesforce. Identify all locations where these public-facing URLs are used. For example, a site URL can be used on your website, social media pages, marketing materials, and templates, such as email signatures and automated responses. Then create a plan to update each location and announce the change to your users and customers.

## Redirection of Non-Enhanced My Domain URLs

Before you deploy enhanced domains, consider the impact on any existing My Domain host name redirections.

Salesforce only redirects your last set of previous My Domain URLs. If you previously changed your My Domain, your previous My Domain URLs redirect to your current My Domain URLs unless you disable those redirects. When you deploy another change to your My Domain, including enabling enhanced domains, existing redirections stop, and Salesforce redirects the My Domains in place before the latest deployment instead.

After you deploy enhanced domains, your previous non-enhanced host names are redirected. In sandboxes, Developer Edition orgs, patch orgs, scratch orgs, and Trailhead Playgrounds, Salesforce stopped those redirections in Winter ’25. In production orgs and demo orgs, redirections for non-enhanced My Domain URLs stop in Spring ’26. For details on the changes related to these redirections and your options in each release, see [Enhanced Domains Timeline](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&release=264.0.0&type=5 "To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL.").

To see if redirects are in place for a previous My Domain, check the Redirections section of the My Domain page.

For more information on redirections, how to determine which My Domain host names are being redirected for your org, and which redirections for previous non-enhanced host names are temporary, see [My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&release=264.0.0&type=5 "When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.").

## Experience Cloud Content Delivery Network (CDN)

When you deploy enhanced domains, the format of your Experience Cloud site URL changes from `ExperienceCloudSitesSubdomainName.force.com` to `MyDomainName.my.site.com`. Your `*.my.site.com` domain includes the Experience Cloud Content Delivery Network (CDN). The Experience Cloud CDN reduces the page load time and provides availability features for your Experience Cloud sites. For more information, see [Content Delivery Networks (CDNs) and Salesforce](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_overview.htm&type=5&language=en_US).

This change requires some adjustments to your configuration. For details, see [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.").

If you disable enhanced domains, your Experience Cloud site URL reverts to its previous `ExperienceCloudSitesSubdomainName.force.com` format and it no longer uses the Experience Cloud CDN. Disabling enhanced domains can require reversing the updates outlined on [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.").

## Testing Packaged-Delivered Functionality

[AppExchange](https://appexchange.salesforce.com/) is the Salesforce marketplace, offering thousands of solutions and services that extend Salesforce. Through AppExchange, Salesforce and our partners offer those solutions through packages. Often those packages include functionality that references your org’s URLs. For example, a package-delivered Visualforce page can contain links to sites, content, or other Visualforce pages. In most cases, you can’t edit those package-delivered components. If you update one of those components, a future package update can overwrite your changes.

We recommend that package developers use relative paths or dynamically generated host names to build links. If they follow that approach, updated links work after a My Domain change, such as enabling enhanced domains. However, it’s possible that a package developer included a hard-coded link in their package. If you find an issue with components or functionality delivered by a package, contact the package developer. Make them aware of the issue so that they can publish a new version of their package that works with enhanced domains and partitioned domains.

## Third-Party Cookie Errors

Enhanced domains comply with browser settings that block third-party cookies, otherwise known as cross-site resources. However, in certain scenarios, you can still see errors related to cross-domain and third-party cookies in Salesforce, even when enhanced domains are deployed.

To avoid these errors, we recommend that you use Lightning Experience. Also, let your users know that they can receive a warning that requires them to open the page in another tab or window, especially on older Setup pages.

For more information on the conditions that can cause these errors, see [Why Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_why.htm&release=264.0.0&type=5 "When you deploy enhanced domains, most of the application URLs for your Salesforce org change. Those changes require testing and impact public links, such as Experience Cloud sites. Understand why Salesforce requires that all customers adopt this new standard, and learn how enhanced domains meet the latest browser requirements.").

## Disable Enhanced Domains

Now that enhanced domains have been enforced, you can’t disable the feature.

## Potential Impact

If enhanced domains aren’t deployed in your Salesforce org before Salesforce deploys the feature for you, here are some issues that can arise.

- Users can experience errors when attempting to access Salesforce, including but not limited to Experience Cloud sites, Salesforce Sites, and Visualforce pages.
- Some embedded content stored in Salesforce no longer appears.
- Third-party applications can lose access to your data.
- Single sign-on integrations with sandboxes can fail.
- Single sign-on integrations with orgs using the \*.cloudforce.com and \*.database.com domain suffixes can fail.

To avoid these issues, we recommend that you test and deploy enhanced domains in a sandbox and deploy enhanced domains in production before Salesforce deploys the feature for you. For more information about what happens in each release, see [Enhanced Domains Timeline](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&release=264.0.0&type=5 "To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL.").

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")