---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d4854a9a51d6d496b8cff72741ba359b57f0a0744fe867b948052bdf48d6d5
title: Partitioned Domains for Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_partitioned_domains_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00c34237e4ac3d54898ff81f7a900f24e541cb80aa16914d25da177f7512db40
description: Sandboxes with enhanced domains use the sandbox partition. Review the login and application domains that Salesforce hosts for sandboxes.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Partitioned Domains for Sandboxes

Sandboxes with enhanced domains use the sandbox partition. Review the login and application domains that Salesforce hosts for sandboxes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Sandboxes with enhanced domains are always partitioned, even though the Use partitioned domains option isn’t on the My Domain Setup page in those orgs.

Here are the partitioned domains that Salesforce hosts for sandboxes with enhanced domains. To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

## My Domain URL Formats for Sandbox Orgs

 
| URL TYPE | URL FORMAT |
| --- | --- |
| Login | `MyDomainName--SandboxName.sandbox.my.salesforce.com` |
| Application Page or Tab | `MyDomainName--SandboxName.sandbox.my.​salesforce.com​/PageID` |
| Content (files) | `MyDomainName--SandboxName.sandbox.file.force.com` |
| Content Management System (CMS) public channels | `MyDomainName--SandboxName.sandbox.cdn.salesforce-experience.com` |
| Email tracking (reserved for future use) | `MyDomainName--SandboxName.sandbox.my.sfdcopens.com` |
| Experience Cloud Sites | `MyDomainName--SandboxName.sandbox.my.site.com` |
| Experience Builder | `MyDomainName--SandboxName.sandbox.builder.salesforce-experience.com` |
| Experience Builder Preview | `MyDomainName--SandboxName.sandbox.preview.salesforce-experience.com` |
| Experience Builder Live Preview | `MyDomainName--SandboxName.sandbox.live-preview.salesforce-experience.com` |
| Lightning | `MyDomainName--SandboxName.sandbox.lightning.force.com` |
| Lightning Container Component | `MyDomainName--SandboxName--PackageName.sandbox.container.force.com` 1 |
| Salesforce App Domain | `MyDomainName.my.salesforce.app` |
| Salesforce Sites | `MyDomainName--SandboxName.sandbox.my.salesforce-sites.com` |
| Setup Pages | `MyDomainName--SandboxName.sandbox.my.salesforce-setup.com` |
| Next generation Omni-Channel engagement (examples: voice and messaging) | `MyDomainName--SandboxName.sandbox.my.salesforce-scrt.com` |
| User Content | `MyDomainName--SandboxName--UniqueID.sandbox.my.force-user-content.com` |
| User Content on a Government Cloud org | `MyDomainName--SandboxName--UniqueID.sandbox.gia.force-user-content.com` |
| User Image (reserved for future use) | `MyDomainName--SandboxName--UniqueID.sandbox.file.force-user-content.com` |
| Visualforce | `MyDomainName--SandboxName--PackageName.sandbox.vf.force.com` 1 |

1 If your installed package is unmanaged, the package name is `c`.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Partitioned Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains.htm&release=264.0.0&type=5 "With partitioned domains, My Domain host names for your Developer Edition org, demo org, patch org, sandbox, scratch org, or Trailhead Playground include a word related to the org type. For example, partitioned domains for Developer Edition and patch orgs include the word develop. Partitioned domains allow Salesforce to maximize the availability of your orgs by gradually rolling out delivery changes. And it’s easier to identify an org by a URL when the domain is partitioned.")