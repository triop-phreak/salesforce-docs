---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4465594f0e584fc341e09d7dbb0e896a67ff60b3070a11a56bee6a656c7345c
title: Traffic Allowances for the Salesforce CDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/community_builder_cdn_usage_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_usage_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65911167574c63e54c84cae9d5db24d93e27c1b7af8d844e16e131f4a30c8704
description: Each byte of traffic that’s requested, whether it’s an image or a complex report, counts toward your content delivery network’s (CDN) usage amount. The amount of traffic allowed over a CDN depends on the license that you purchase. Understand how to monitor your Salesforce CDN usage and what happens if you exceed the terabyte limit.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Traffic Allowances for the Salesforce CDN

Each byte of traffic that’s requested, whether it’s an image or a complex report, counts toward your content delivery network’s (CDN) usage amount. The amount of traffic allowed over a CDN depends on the license that you purchase. Understand how to monitor your Salesforce CDN usage and what happens if you exceed the terabyte limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

Within each production environment, you can define multiple domains in a sandbox, but only one custom domain associated with a sandbox org can use the Salesforce CDN.

## Traffic Allowances by License Type

If you have any of these items, you’re entitled to 48 terabytes of traffic per year and 10 single certificate domains.

- Salesforce CMS, Commerce Apps, or External Apps
- A Customer Community license, a Customer Community Plus license, or a Partner Community license

If you require more traffic for your org, contact your account representative to purchase additional terabytes. If you exceed the traffic allowance, a representative contacts you to discuss purchasing more terabytes for your business needs. To request more single certificate domains, you can log a ticket with Salesforce Customer Support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note If you exceed the traffic limit, we don’t shut down your site or move remove your domain from our CDN.

## CDN Usage Reports

You can use two reports to check your Salesforce CDN usage. A CDN Usage report is part of the Experience Management Package found in AppExchange. You can also create a custom report type with Domains as the primary object.

If you need help with managing your usage, contact Salesforce Customer Support.

#### See Also

- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&release=264.0.0&type=5 "Provide a branded experience for users who access your external-facing Salesforce content by serving your Digital Experiences or Salesforce Sites on a domain that you own, such as https://www.example.com.")
- [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&release=264.0.0&type=5 "Optimize page load times and site performance with our content delivery network. Salesforce partners with a content delivery network (CDN) provider to efficiently deliver publicly cacheable content to users on your Experience Cloud sites. We recommend the Salesforce CDN for custom domains that serve Digital Experiences, including Experiences built with Experience Cloud, Commerce, and Industries licenses.")
- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)