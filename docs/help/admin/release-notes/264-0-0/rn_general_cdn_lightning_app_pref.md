---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1626476665b2ba6f09aee78da128edfd2a1009fe2cd7f6c81c862fda12a42b6c
title: Turn on CDN for All Lightning App Static Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_general_cdn_lightning_app_pref.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_cdn_lightning_app_pref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a524e6b68c477576c02a0ce9e2fb2ffb1ca505d8cafa3a79f42c64b217126d6a
description: Extend the Lightning components framework content delivery network (CDN) to serve all of the static resources for your Lightning apps. Previously, the CDN served only static resources for Lightning pages.
products:
  - Cross Cloud
release: "264"
---
# Turn on CDN for All Lightning App Static Resources

Extend the Lightning components framework content delivery network (CDN) to serve all of the static resources for your Lightning apps. Previously, the CDN served only static resources for Lightning pages.

**Where:** This change applies to Lightning Experiences in Group, Essentials, Starter Suite, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** Go to **Setup** | **Security** | **Session Settings** and check **Serve all Lighting app static resources through CDN**. You can only turn on this preference if you also enable Lightning CDN for your org. If the **Enable Content Delivery Network (CDN) for Lightning Component framework** settings is off, then the option to enable **Serve All Lightning App Static Resources Through CDN** is grayed out. This option is also gray if you've already enabled both settings.

#### See Also

- [_Salesforce Help_: Use Lightning CDN to Load Applications Faster](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/perf_cdn.htm)