---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a09a0ad8a7e22ac9c1804e2bc145fd0885c000842a41b9a0f79faf9fb35c0f6
title: Content Delivery Networks for Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_content_delivery_networks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_content_delivery_networks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0f8044b457110fce378aee2b04a891afc01b908e0375b32308922c5daf0e265
description: Get fast and reliable access to Salesforce Government Cloud resources with a content delivery network (CDN), ‌a system of distributed servers. CDNs deliver web content and digital resources based on users' geographic locations.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Content Delivery Networks for Government Cloud

Get fast and reliable access to Salesforce Government Cloud resources with a content delivery network (CDN), ‌a system of distributed servers. CDNs deliver web content and digital resources based on users' geographic locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

CDNs store content on nearby servers to reduce latency and optimize performance. Salesforce Government Cloud uses the Salesforce CDN provider authorized up to the FedRAMP-Moderate level. However, as the Salesforce CDN provider operates outside of the Government Cloud Plus authorization boundary, CDNs are disabled by default for all new sites created from Government Cloud orgs. Customers requiring CDN functionality can choose between these CDN solutions to meet their mission needs:

- Enhanced Domains
- Lightning CDN
- Intelligent Content Delivery Network (iCDN)
- Bring Your Own Third-Party Service or CDN

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note For Government Cloud customers that use Marketing Cloud, you must enable CDNs in Marketing Cloud. See [Set Up Marketing Cloud in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_marketing_cloud_setup.htm&language=en_US).

## Enhanced Domains

Enhanced Domains require CDNs to access a public virtual IP address (VIP) to retrieve your cached data. This data is stored outside the Government Cloud Plus authorization boundary.

## Lightning CDN

Salesforce admins can improve the performance of Salesforce sites with Lightning CDN. Lightning CDN is similar to Enhanced Domains but uses publicly available VIPs to retrieve cached Lightning web component content.

## Intelligent Content Delivery Network (iCDN)

Mission owners can set up a content delivery network for their custom domains in Experience Builder, Salesforce Tabs, and Visualforce sites to optimize delivery of static resources through iCDN.

## Bring Your Own Third-Party Service or CDN

Alternatively, Government Cloud Plus and Government Cloud Plus – Defense customers can set up a third-party-hosted CDN to meet their content delivery requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note By using this functionality, you accept the risks of your data being stored outside the Government Cloud Plus authorization boundary. Bring Your Own Third-Party Service or CDN is the only supported solution for `salesforce.mil` customers in the Government Cloud Plus – Defense environment.

#### See Also

- [Set Up Marketing Cloud in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_marketing_cloud_setup.htm&release=264.0.0&type=5 "Learn the essential steps and considerations for setting up Marketing Cloud in Salesforce Government Cloud Plus.")
- [Content Delivery Networks (CDNs) and Salesforce](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_overview.htm&type=5&language=en_US)
- [Use a Third-Party Service or CDN to Serve Your Custom Domain](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_external_host.htm&type=5&language=en_US)