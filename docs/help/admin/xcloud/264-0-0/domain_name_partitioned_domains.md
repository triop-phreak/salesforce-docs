---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a72ea3df5072f4f68d0fb1e4e923611cb178bd9046893238cf3144f2f14029c2
title: Partitioned Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_partitioned_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 658bb71e9950ab3f9c2a90dc8c3ca8e3fc1f542180b87c0c1482a622799962cd
description: With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Partitioned Domains

With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

Partitioned Domains are available in Developer Edition orgs, demo orgs, patch orgs, scratch orgs, and Trailhead Playgrounds with enhanced domains. Sandboxes with enhanced domains are always partitioned.

Only the sandbox partition is available in Government Cloud—Defense orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Qualifying new orgs get partitioned domains by default, and you can’t disable this feature in those orgs.

Partitioned domains allow Salesforce to gradually roll out service delivery changes by org type. For example, Developer Edition orgs can get an update separately from production orgs. This staggered approach maximizes the availability of production and sandbox orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Salesforce content delivery network (CDN) is enabled by default for sites that use enhanced domains (\*.my.site.com). However, Salesforce CDN isn’t supported for Experience Cloud sites that use partitioned domains.

My Domain uses partitioned domains for new orgs of these types, and you can enable partitioned domains in these types.

 
| Org Type | Partition Name |
| --- | --- |
| Developer Edition orgs | develop |
| Demo orgs | demo |
| Patch orgs | patch |
| Sandboxes | sandbox |
| Scratch orgs | scratch |
| Trailblazer Playgrounds | trailblaze |

For example, the My Domain login URL format for a partitioned Developer Edition org is `https://MyDomainName.develop.my.salesforce.com`.

- **[Enable Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_enable.htm&release=264.0.0&type=5)**  
    To maximize the availability of your orgs, enable and deploy partitioned domains for your My Domain in your existing Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground. Partitioned domains allow Salesforce to gradually roll out service delivery changes by org type. When a domain is partitioned, it includes a word related to the org type, which also makes it easier to identify an org by a URL.
- **[Partitioned Domains for Demo Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_demo.htm&release=264.0.0&type=5)**  
    Review the login and application domains that Salesforce hosts for demo orgs with partitioned domains.
- **[Partitioned Domains for Developer Edition Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_de.htm&release=264.0.0&type=5)**  
    Review the login and application domains that Salesforce hosts for Developer Edition orgs with partitioned domains. New Developer Edition and patch orgs are partitioned by default.
- **[Partitioned Domains for Patch Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_patch.htm&release=264.0.0&type=5)**  
    Review the login and application domains that Salesforce hosts for patch orgs with partitioned domains.
- **[Partitioned Domains for Sandboxes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_sandbox.htm&release=264.0.0&type=5)**  
    Sandboxes with enhanced domains use the sandbox partition. Review the login and application domains that Salesforce hosts for sandboxes.
- **[Partitioned Domains for Scratch Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_scratch.htm&release=264.0.0&type=5)**  
    Review the login and application domains that Salesforce hosts for scratch orgs with partitioned domains. New scratch orgs are partitioned by default.
- **[Partitioned Domains for Trailhead Playgrounds](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_playground.htm&release=264.0.0&type=5)**  
    Review the login and application domains that Salesforce hosts for Trailhead Playgrounds with partitioned domains. New Trailhead Playgrounds are partitioned by default.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&release=264.0.0&type=5 "Enhanced domains are the current version of My Domain that meets the latest browser requirements. With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. This feature changed domain suffixes (the part after the My Domain name) to meet the latest security standards. With no instance names, enhanced My Domain URLs are easier for users to remember and don’t change when your org is moved to another Salesforce instance. Because enhanced domains meet the latest browser requirements, this feature was enforced in Winter ’24.")