---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc895bc9166b5d1255ed699d0496effc48ec948518c88d9669d00c183c3f87a3
title: Partitioned Domains for Developer Edition Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_partitioned_domains_de.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_de.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89ea1908753b16dd295db74cfddf78a73e7e56a8b7d605dba642e7e360707802
description: Review the login and application domains that Salesforce hosts for Developer Edition orgs with partitioned domains. New Developer Edition and patch orgs are partitioned by default.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Partitioned Domains for Developer Edition Orgs

Review the login and application domains that Salesforce hosts for Developer Edition orgs with partitioned domains. New Developer Edition and patch orgs are partitioned by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

Partitioned Domains require enhanced domains. The developer partition isn’t available in Government Cloud—Defense orgs. Qualifying new orgs get partitioned domains by default, and you can’t disable this feature in those orgs.

If partitioned domains were enabled in a patch org before Winter ’24, that org uses the develop partition.

In Developer Edition orgs, the org’s My Domain name ends in `-dev-ed`. For example: `https://example-dev-ed.my.salesforce.com`.

Here are the domains that Salesforce hosts for Developer Edition orgs with partitioned domains. To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

 
| URL TYPE | URL FORMAT |
| --- | --- |
| Login | `MyDomainName.develop.my.salesforce.com` |
| Application Page or Tab | `MyDomainName.develop.my.​salesforce.com​/PageID` |
| Content (files) | `MyDomainName.develop.file.force.com` |
| Content Management System (CMS) public channels | `MyDomainName.develop.cdn.salesforce-experience.com` |
| Email tracking (reserved for future use) | `MyDomainName.develop.my.sfdcopens.com` |
| Experience Cloud Sites | `MyDomainName.develop.my.site.com` |
| Experience Builder | `MyDomainName.develop.builder.salesforce-experience.com` |
| Experience Builder Preview | `MyDomainName.develop.preview.salesforce-experience.com` |
| Experience Builder Live Preview | `MyDomainName.develop.live-preview.salesforce-experience.com` |
| Lightning | `MyDomainName.develop.lightning.force.com` |
| Lightning Container Component | `MyDomainName--PackageName.develop.container.force.com` 1 |
| Salesforce App Domain | `MyDomainName.my.salesforce.app` |
| Salesforce Sites | `MyDomainName.develop.my.salesforce-sites.com` |
| Setup Pages | `MyDomainName.develop.my.salesforce-setup.com` |
| Next generation Omni-Channel engagement (examples: voice and messaging) | `MyDomainName.develop.my.salesforce-scrt.com` |
| User Content | `MyDomainName--UniqueID.develop.my.force-user-content.com` |
| User Content on a Government Cloud org | `MyDomainName--UniqueID.develop.gia.force-user-content.com` |
| User Image (reserved for future use) | `MyDomainName--UniqueID.develop.file.force-user-content.com` |
| Visualforce | `MyDomainName--PackageName.develop.vf.force.com` 1 |

1 If your installed package is unmanaged, the package name is `c`

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5 "With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.")
- [Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&release=264.0.0&type=5 "Enhanced domains are the current version of My Domain that meets the latest browser requirements. With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. This feature changed domain suffixes (the part after the My Domain name) to meet the latest security standards. With no instance names, enhanced My Domain URLs are easier for users to remember and don’t change when your org is moved to another Salesforce instance. Because enhanced domains meet the latest browser requirements, this feature was enforced in Winter ’24.")