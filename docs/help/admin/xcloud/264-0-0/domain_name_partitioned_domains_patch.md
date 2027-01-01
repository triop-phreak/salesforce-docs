---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a36396b272f97d2f29ee438011b5b3e01d76179de8d21db66e7dc3fbbc0a919a
title: Partitioned Domains for Patch Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_partitioned_domains_patch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_patch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59ea1741264745ac83e3ac911b997a88bb8a31d0cfa3501738717a0534a6af46
description: Review the login and application domains that Salesforce hosts for patch orgs with partitioned domains.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Partitioned Domains for Patch Orgs

Review the login and application domains that Salesforce hosts for patch orgs with partitioned domains.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Partitioned Domains require enhanced domains. The patch partition isn’t available in Government Cloud—Defense orgs. Qualifying new orgs get partitioned domains by default, and you can’t disable this feature in those orgs.

If partitioned domains were enabled in a patch org before Winter ’24, that org uses the develop partition.

Here are the domains that Salesforce hosts for patch orgs with partitioned domains. To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

 
| URL TYPE | URL FORMAT |
| --- | --- |
| Login | `MyDomainName.patch.my.salesforce.com` |
| Application Page or Tab | `MyDomainName.patch.my.​salesforce.com​/PageID` |
| Content (files) | `MyDomainName.patch.file.force.com` |
| Content Management System (CMS) public channels | `MyDomainName.patch.cdn.salesforce-experience.com` |
| Email tracking (reserved for future use) | `MyDomainName.patch.my.sfdcopens.com` |
| Experience Cloud Sites | `MyDomainName.patch.my.site.com` |
| Experience Builder | `MyDomainName.patch.builder.salesforce-experience.com` |
| Experience Builder Preview | `MyDomainName.patch.preview.salesforce-experience.com` |
| Experience Builder Live Preview | `MyDomainName.patch.live-preview.salesforce-experience.com` |
| Lightning | `MyDomainName.patch.lightning.force.com` |
| Lightning Container Component | `MyDomainName--PackageName.patch.container.force.com` 1 |
| Salesforce App Domain | `MyDomainName.my.salesforce.app` |
| Salesforce Sites | `MyDomainName.patch.my.salesforce-sites.com` |
| Setup Pages | `MyDomainName.patch.my.salesforce-setup.com` |
| Next generation Omni-Channel engagement (examples: voice and messaging) | `MyDomainName.patch.my.salesforce-scrt.com` |
| User Content | `MyDomainName--UniqueID.patch.my.force-user-content.com` |
| User Content on a Government Cloud org | `MyDomainName--UniqueID.patch.gia.force-user-content.com` |
| User Image (reserved for future use) | `MyDomainName--UniqueID.patch.file.force-user-content.com` |
| Visualforce | `MyDomainName--PackageName.patch.vf.force.com` 1 |

1 If your installed package is unmanaged, the package name is `c`

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5 "With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.")