---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43e14eb420e4086591f96a773558ee9307afe912f69d608d1b0aead157076e4e
title: Salesforce Migrates Enhanced and Custom Domains Serving Digital Experiences to Cloudflare CDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_experiences_cloudflare_cdn.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_cloudflare_cdn.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a74a905a98c15cc2a435dac73802b075d1063bec61c6c8ae97fd6e2c90a9290d
description: Beginning in 2026, Salesforce is migrating all enhanced and custom domains serving Digital Experiences that use the Salesforce Content Delivery Network (CDN) from Akamai to Cloudflare. Starting with the Spring ’26 release, all enhanced and custom domains that use the Salesforce CDN service are created using the Cloudflare CDN as the default service provider. You can manually migrate custom domains to the Cloudflare CDN ahead of the Salesforce-initiated migration.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Salesforce Migrates Enhanced and Custom Domains Serving Digital Experiences to Cloudflare CDN

Beginning in 2026, Salesforce is migrating all enhanced and custom domains serving Digital Experiences that use the Salesforce Content Delivery Network (CDN) from Akamai to Cloudflare. Starting with the Spring ’26 release, all enhanced and custom domains that use the Salesforce CDN service are created using the Cloudflare CDN as the default service provider. You can manually migrate custom domains to the Cloudflare CDN ahead of the Salesforce-initiated migration.

**Where:** This change applies to [Aura and LWR](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) using the CDN accessed through Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** The migration occurs from January through June 2026.

**How:** To manually migrate your custom domain, from Setup, enter Domains in the Quick Find box and select **Domains**. From the list of domains, select the domain to edit. Select **Use the Cloudflare® CDN to serve this domain**. After the domain has migrated, you receive a notification. Click **Activate** to begin using the migrated domain.

![Domains Setup page showing the Use the Cloudflare® CDN to serve this domain option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/experience_cloud/cdn_cloudflare.png)

#### See Also

- [_Salesforce Help_: Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_salesforce_cdn.htm&type=5&language=en_US)