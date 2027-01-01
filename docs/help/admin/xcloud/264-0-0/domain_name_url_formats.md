---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c24582f1f248502d6ea8f79fef28047b2222e13126e3bf6402e75c66fd47266
title: My Domain Login and Application URL Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_url_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c498347a77ef0ec2d214d73a2ff2d61e5e3bd2852caeccd7916d86bb29b0b2ac
description: Review the login and application URL formats for Salesforce orgs. The URLs are different for production and sandbox orgs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# My Domain Login and Application URL Formats

Review the login and application URL formats for Salesforce orgs. The URLs are different for production and sandbox orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

Enhanced domains are the current version of My Domain that meets the latest browser requirements.

If your org was created before Summer ’22, enhanced domains weren’t enabled by default. To understand the impact to your org when enhanced domains were deployed, see [My Domain URL Format Changes with Enhanced Domains Deployment](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&release=264.0.0&type=5 "Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier.").

To better understand the purpose of each host name and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

## My Domain URL Formats for Production Orgs

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For URL formats for sandboxes and other non-production orgs such as scratch, patch, and Developer Edition orgs, see [Partitioned Domains for Developer Edition Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_de.htm&release=264.0.0&type=5 "Review the login and application domains that Salesforce hosts for Developer Edition orgs with partitioned domains. New Developer Edition and patch orgs are partitioned by default.").

 
| URL TYPE | URL FORMAT |
| --- | --- |
| Login | `MyDomainName.my.salesforce.com` |
| Application Page or Tab | `MyDomainName.my.​salesforce.com​/PageID` |
| Content (files) | `MyDomainName.file.force.com` |
| Content Management System (CMS) public channels | `MyDomainName.cdn.salesforce-experience.com` |
| Email tracking (reserved for future use) | `MyDomainName.my.sfdcopens.com` |
| Experience Cloud sites | `MyDomainName.my.site.com` |
| Experience Builder | `MyDomainName.builder.salesforce-experience.com` |
| Experience Builder Preview | `MyDomainName.preview.salesforce-experience.com` |
| Experience Builder Live Preview | `MyDomainName.live-preview.salesforce-experience.com` |
| Lightning | `MyDomainName.lightning.force.com` |
| Lightning Container Component | `MyDomainName--PackageName.container.force.com` 1 |
| Salesforce App Domain | `MyDomainName.my.salesforce.app` |
| Salesforce Sites | `MyDomainName.my.salesforce-sites.com` |
| Setup Pages | `MyDomainName.my.salesforce-setup.com` |
| Next generation Omni-Channel engagement (examples: voice and messaging) | `MyDomainName.my.salesforce-scrt.com` |
| User Content | `MyDomainName--UniqueID.my.force-user-content.com` |
| User Content on a Government Cloud org | `MyDomainName--UniqueID.gia.force-user-content.com` |
| User Image (reserved for future use) | `MyDomainName--UniqueID.file.force-user-content.com` |
| Visualforce | `MyDomainName--PackageName.vf.force.com` 1 |

1 If your installed package is unmanaged, the package name is c.

#### See Also

- [What Determines Your URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats_what_determines.htm&release=264.0.0&type=5 "Understand how your My Domain affects the login and application URLs for your Salesforce org, and learn about enhanced domains. Review the impact of stabilizing certain URL formats when you have a My Domain.")
- [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.")
- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)