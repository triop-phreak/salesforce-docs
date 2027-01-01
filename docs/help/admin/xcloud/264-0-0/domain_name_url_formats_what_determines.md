---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ec40fbe1e9c426db08cd04ecea2fe60e1d5781b417155c31117afac7fc35cad
title: What Determines Your URL Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_url_formats_what_determines.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats_what_determines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9537877bac2f8a10d886c41a0139bc63ee4911cd1ec30ca02ade90ccc409c02
description: Understand how your My Domain affects the login and application URLs for your Salesforce org, and learn about enhanced domains. Review the impact of stabilizing certain URL formats when you have a My Domain.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What Determines Your URL Formats

Understand how your My Domain affects the login and application URLs for your Salesforce org, and learn about enhanced domains. Review the impact of stabilizing certain URL formats when you have a My Domain.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

My Domain provides a customer-specific login URL for your Salesforce org and updates your Visualforce, Experience Builder, and content URLs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note All orgs get a My Domain by default. If you don’t like your My Domain name or circumstances warrant a change, you can rename it.

The My Domain format of the login URL for a production org is `MyDomainName.my.salesforce.com`. You can also allow users to continue to log in from `login.salesforce.com`. With enhanced domains, which were enforced in Winter ’24, Salesforce application URLs also contain your My Domain name as a subdomain and URLs for sandboxes use a different format.

For non-production orgs other than sandboxes, the URL formats differ based on whether partitioned domains are enabled. Qualifying new orgs get this feature by default. With partitioned domains, the My Domain URL formats include a word related to the org type.

## Partitioned Domains

With partitioned domains, My Domain host names for your non-production org include a word related to the org type. For example, partitioned domains for Developer Edition orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.

Qualifying new non-production orgs are partitioned by default, and you can’t disable partitioning in those orgs.

For more information and lists of the URL formats for these org types, see [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5 "With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.").

## Enhanced Domains

Enhanced domains are the current version of My Domain that meets the latest browser requirements. In Winter ’24, all orgs got enhanced domains and the feature can’t be disabled.

With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. These URLs also comply with the latest browser requirements, allowing your users to access Salesforce using browsers that block third-party cookies.

All application URLs start with your org’s My Domain name and no application URLs contain your instance name. Also, sandbox org URLs include the word “sandbox,” making it easy to identify a sandbox org from its URL. With no instance names, enhanced My Domain URLs are easier for users to remember and remain stabilized when your org is moved to another Salesforce instance.

If your org was created before Summer ’22, enhanced domains weren’t enabled by default. When enhanced domains were deployed, the domain suffix—the part after the My Domain name—changed for Experience Cloud sites, Salesforce Sites, content files, Site.com Studio, Experience Builder, and Visualforce URLs.

Before enhanced domains were deployed, the formats for several other URLs varied based on the My Domain setting: **Stabilize URLs for Visualforce, Experience Builder, Site.com Studio, and content files**.

For a full list of URL formats that changed when enhanced domains were deployed, see [My Domain URL Format Changes with Enhanced Domains Deployment](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&release=264.0.0&type=5 "Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier.").

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [My Domain Login and Application URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats.htm&release=264.0.0&type=5 "Review the login and application URL formats for Salesforce orgs. The URLs are different for production and sandbox orgs.")
- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)