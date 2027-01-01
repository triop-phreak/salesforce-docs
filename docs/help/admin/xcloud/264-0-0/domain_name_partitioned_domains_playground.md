---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8078b6b9213106a337a5061271c7cc5f7bf4a1ab3a89a3f3cefd7c4152648a74
title: Partitioned Domains for Trailhead Playgrounds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_partitioned_domains_playground.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_playground.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58d0a4a1bb8395be74e10fa487a1fddf9bee23e114b0b5a4b9c76cb67f11dbcb
description: Review the login and application domains that Salesforce hosts for Trailhead Playgrounds with partitioned domains. New Trailhead Playgrounds are partitioned by default.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Partitioned Domains for Trailhead Playgrounds

Review the login and application domains that Salesforce hosts for Trailhead Playgrounds with partitioned domains. New Trailhead Playgrounds are partitioned by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Partitioned Domains require enhanced domains. The trailblaze partition isn’t available in Government Cloud—Defense orgs. Qualifying new orgs get partitioned domains by default, and you can’t disable this feature in those orgs.

Here are the domains that Salesforce hosts for Trailhead Playgrounds with partitioned domains. To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

 
| URL TYPE | URL FORMAT |
| --- | --- |
| Login | `MyDomainName.trailblaze.my.salesforce.com` |
| Application Page or Tab | `MyDomainName.trailblaze.my.​salesforce.com​/PageID` |
| Content (files) | `MyDomainName.trailblaze.file.force.com` |
| Content Management System (CMS) public channels | `MyDomainName.trailblaze.cdn.salesforce-experience.com` |
| Email tracking (reserved for future use) | `MyDomainName.trailblaze.my.sfdcopens.com` |
| Experience Cloud Sites | `MyDomainName.trailblaze.my.site.com` |
| Experience Builder | `MyDomainName.trailblaze.builder.salesforce-experience.com` |
| Experience Builder Preview | `MyDomainName.trailblaze.preview.salesforce-experience.com` |
| Experience Builder Live Preview | `MyDomainName.trailblaze.live-preview.salesforce-experience.com` |
| Lightning | `MyDomainName.trailblaze.lightning.force.com` |
| Lightning Container Component | `MyDomainName--PackageName.trailblaze.container.force.com` 1 |
| Salesforce App Domain | `MyDomainName.my.salesforce.app` |
| Salesforce Sites | `MyDomainName.trailblaze.my.salesforce-sites.com` |
| Setup Pages | `MyDomainName.trailblaze.my.salesforce-setup.com` |
| Next generation Omni-Channel engagement (examples: voice and messaging) | `MyDomainName.trailblaze.my.salesforce-scrt.com` |
| User Content | `MyDomainName--UniqueID.trailblaze.my.force-user-content.com` |
| User Content on a Government Cloud org | `MyDomainName--UniqueID.trailblaze.gia.force-user-content.com` |
| User Image (reserved for future use) | `MyDomainName--UniqueID.trailblaze.file.force-user-content.com` |
| Visualforce | `MyDomainName--PackageName.trailblaze.vf.force.com` 1 |

1 If your installed package is unmanaged, the package name is `c`

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5 "With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.")