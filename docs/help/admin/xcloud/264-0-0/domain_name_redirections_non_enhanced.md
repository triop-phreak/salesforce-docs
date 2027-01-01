---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 431ecd5074602ca0a5a41d3d9756f0b8923da4887281588ce8d75576058fe461
title: Prepare for the End of Redirections for Non-Enhanced Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_redirections_non_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5b2b07bbe240793fd5d2ea5ee2120a03060a2e6e93041dd5c346630bfb938aa
description: After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prepare for the End of Redirections for Non-Enhanced Domains

After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

After enhanced domains deployment, Salesforce redirected three categories of non-enhanced host names.

- Your previous `*.force.com` site host names.
- Other previous non-enhanced My Domain host names.
- If your org was created before Summer ’20, some host names that contained your instance name but not your My Domain name.

To see if redirections are in place for a previous My Domain, check the Redirections section of the My Domain Setup page.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning My Domain URL redirections help prevent disruption, but they’re not intended as a permanent solution. Not all services work well with redirections, and a redirection adds a step to the process of loading the final web page. Whenever you deploy a new My Domain, we highly recommend that you disable redirections during testing and update all references to your old URLs.

## Track the Source of Redirections

After you search the metadata for your org to determine where the impacted URLs are used in Salesforce, discovering all the other places that your URLs are used can be more complex. For example, site URLs and content URLs can be used on your website, Social media pages, marketing materials, and templates, such as email signatures and automated responses. To help you identify these locations outside of Salesforce, the Hostname Redirects event type includes the referrer and origin sent with each request that Salesforce redirects.

Even though Salesforce stopped redirections for legacy (non-enhanced) host names, the Hostname Redirects event type still captures blocked attempts to access the legacy host names. For these events, the REDIRECT\_REASON is `Redirection was blocked because redirections for the legacy SOURCE_HOSTNAME are no longer supported.`

For more information, see [Log My Domain Host Name Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_log.htm&release=264.0.0&type=5 "To reduce disruption, Salesforce redirects multiple host names automatically when you deploy a change to your My Domain. To track blocked and successful redirections for your My Domain host names, enable event logging for these redirections.").

## Notify Users During Redirections

To help your users update outdated links and bookmarks, show a brief message during the redirection that provides the current URL. See [Manage My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_manage.htm&release=264.0.0&type=5 "Control whether to redirect users who visit your previous My Domain URLs to the current My Domain URL. To help your users adopt the new URLs after a My Domain change, optionally turn on a brief message during My Domain URL redirections. And test the end of support for incorrect instanced URLs in API traffic.").

## Previous \*.force.com Site Host Names

When you enabled and deployed enhanced domains, the host name formats changed for your Experience Cloud sites and Salesforce Sites. For the replacement format for each of these host names, see [My Domain URL Format Changes with Enhanced Domains Deployment](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&release=264.0.0&type=5 "Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier."). To understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

Here are the `*.force.com` site host names for a production org that are no longer redirected.

- `ExperienceCloudSiteSubdomain.force.com`
- `SitesSubdomainName.force.com`
- `SitesSubdomainName.secure.force.com`

Here are the `.*force.com` site host names for a sandbox that are no longer redirected.

- `SandboxName-ExperienceCloudSiteSubdomain.InstanceName.force.com`
- `SandboxName-SitesSubdomainName.InstanceName.force.com`

## Instanced Login Host Name in API Calls

Before all orgs had a My Domain, some customers accessed Salesforce with their instanced URL, such as https://na42.salesforce.com, especially in code and API calls. Salesforce doesn’t recommend using that login URL. First, API calls to a Hyperforce org can’t use that method. Second, when your org is moved to another Salesforce instance, code and API calls that use the instanced URL break.

Although API traffic that uses your correct instanced URL continues to work after these changes, that API traffic stops working if your org’s instance changes. Your org’s instance name can change during regular maintenance, such as an instance refresh, or during a migration to the latest infrastructure, such as Hyperforce. For that reason, we recommend that you use your My Domain login URL in API calls.

API traffic that uses an incorrect instanced URL stops working on a rolling basis shortly after your org gets the Winter ’27 release. To test this change before that change is enforced, enable **Block API traffic that uses an incorrect instanced URL** in the Redirections section of the My Domain page in Setup after June 18, 2026.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning If you enable “Block API traffic that uses an incorrect instanced URL” before the related [known issue](https://help.salesforce.com/s/issue?id=a02Ka00000jhXdQ) is resolved, SOAP login URLs via Visualforce pages can return a 400 Bad Request error. Salesforce plans to deploy a fix for that issue June 16–18, 2026, so we recommend that you test this change after June 18, 2026.

For more information, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&type=1&language=en_US).

## Other Non-Enhanced My Domain Host Names

When you enabled and deployed enhanced domains, your other previous non-enhanced My Domain host names were redirected. For the updated formats for each of these host names, see [My Domain URL Format Changes with Enhanced Domains Deployment](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&release=264.0.0&type=5 "Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier."). To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

Here are the non-enhanced host names for a production org that were temporarily redirected after you enabled and deployed enhanced domains.

- `MyDomainName--PackageName.container.lightning.com` 1
- `MyDomainName--c.documentforce.com`
- `MyDomainName.builder.salesforce-communities.com`
- `MyDomainName.livepreview.salesforce-communities.com`
- `MyDomainName.preview.salesforce-communities.com`
- `MyDomainName--UniqueID.a.forceusercontent.com`
- `MyDomainName--UniqueID.c.my.force-user-content.com`
- `MyDomainName--PackageName.visualforce.com` 1
- `MyDomainName--c.InstanceName.content.force.com`
- `MyDomainName--sitestudio.InstanceName.force.com`
- `MyDomainName--livepreview.InstanceName.force.com`
- `MyDomainName--sitepreview.InstanceName.force.com`
- `MyDomainName--PackageName.InstanceName.visual.force.com` 1
- `MyDomainName--sitestudio.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--livepreview.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--sitepreview.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--c.InstanceName.content.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--PackageName.InstanceName.visual.sfdc-HyperforceInstanceName.force.com` 1

Here are the non-enhanced host names for a sandbox that were temporarily redirected after you enabled and deployed enhanced domains.

- `MyDomainName--SandboxName.my.salesforce.com`
- `MyDomainName--SandboxName.lightning.force.com`
- `MyDomainName--SandboxName--PackageName.container.lightning.com` 1
- `MyDomainName--SandboxName--UniqueID.b.forceusercontent.com`
- `MyDomainName--SandboxName--UniqueID.c.forceusercontent.com`
- `MyDomainName--SandboxName--c.documentforce.com`
- `MyDomainName--SandboxName.builder.salesforce-communities.com`
- `MyDomainName--SandboxName.livepreview.salesforce-communities.com`
- `MyDomainName--SandboxName.preview.salesforce-communities.com`
- `MyDomainName--SandboxName.InstanceName.my.salesforce.com`
- `MyDomainName--SandboxName--PackageName.visualforce.com` 1
- `MyDomainName--SandboxName--c.InstanceName.content.force.com`
- `MyDomainName--SandboxName--sitestudio.InstanceName.force.com`
- `MyDomainName--SandboxName--livepreview.InstanceName.force.com`
- `MyDomainName--SandboxName--sitepreview.InstanceName.force.com`
- `MyDomainName--SandboxName--PackageName.InstanceName.visual.force.com` 1
- `MyDomainName--SandboxName--c.InstanceName.content.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--SandboxName--sitestudio.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--SandboxName--livepreview.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--SandboxName--sitepreview.InstanceName.sfdc-HyperforceInstanceName.force.com`
- `MyDomainName--SandboxName--PackageName.InstanceName.visual.sfdc-HyperforceInstanceName.force.com` 1

1 If your installed package is unmanaged, the package name is `c`.

## Instanced URLs Without My Domain

If your org was created before October 2020, you didn’t get a My Domain by default. In that case, your users accessed Salesforce with these host names that contained your instance name but not your My Domain name. These URLs are no longer valid.

- `InstanceName.lightning.force.com`
- `InstanceName.salesforce.com` 1
- `ExperienceCloudSiteSubdomainName--builder.InstanceName.force.com`
- `ExperienceCloudSiteSubdomainName--preview.InstanceName.force.com`
- `ExperienceCloudSiteSubdomainName--live.InstanceName.force.com`
- `sitestudio.InstanceName.force.com`
- `sitepreview.InstanceName.force.com`
- `livepreview.InstanceName.force.com`
- `InstanceName--UniqueID.a.forceusercontent.com`
- `InstanceName--UniqueID.b.forceusercontent.com`
- `InstanceName--UniqueID.c.forceusercontent.com`
- `c.InstanceName.content.force.com`
- `PackageName.InstanceName.visual.force.com` 1
- `Region.scrt.sfdc.sh`

1 The My Domain redirection settings have no impact on redirections for API requests to this host name.

2 If your installed package is unmanaged, the package name is `c`.

## Legacy Host Names That Contain an Instance Name

With enhanced domains, your My Domain host names contain no instance names and those host names don’t change when your org moves to another Salesforce instance. For this reason, we recommend that you use your My Domain host names instead of host names that contain an instance.

Notice that some of the legacy host names include your instance name. Here are two examples.

- `MyDomainName--c.InstanceName.content.force.com`
- `MyDomainName--c.InstanceName.visual.sfdc-HyperforceInstanceName.force.com`

Those host names are no longer valid, even if they contain the correct instance name.

#### See Also

- [My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&release=264.0.0&type=5 "When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.")
- [Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&release=264.0.0&type=5 "Enhanced domains are the current version of My Domain that meets the latest browser requirements. With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. This feature changed domain suffixes (the part after the My Domain name) to meet the latest security standards. With no instance names, enhanced My Domain URLs are easier for users to remember and don’t change when your org is moved to another Salesforce instance. Because enhanced domains meet the latest browser requirements, this feature was enforced in Winter ’24.")
- [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.")
- [Test My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_test.htm&release=264.0.0&type=5 "Follow these guidelines to test My Domain changes and to ensure a smooth transition to the new My Domain URLs.")