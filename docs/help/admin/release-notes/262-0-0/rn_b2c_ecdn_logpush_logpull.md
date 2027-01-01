---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c679b0b3f4b68d522844e2ced1900af98ecec4a4df83cbeb71f60c60843d6d9f
title: Stream and Download eCDN Logs from Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_ecdn_logpush_logpull.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_ecdn_logpush_logpull.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bcd9433f46bff73863b06b8fec6dd4749c86998cbcc8cd833810eaf3b607e3e
description: Monitor and troubleshoot your eCDN traffic directly from the Logs tab on the Configure Zones page. Use Logpush to stream HTTP Requests, Firewall Events, or Page Shield Events continuously to Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk, with up to 2 active jobs per zone. Use Logpull to download request logs from the past 7 days on demand with no destination setup required.
products:
  - Cross Cloud
release: "262"
---
# Stream and Download eCDN Logs from Business Manager

Monitor and troubleshoot your eCDN traffic directly from the Logs tab on the Configure Zones page. Use Logpush to stream HTTP Requests, Firewall Events, or Page Shield Events continuously to Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk, with up to 2 active jobs per zone. Use Logpull to download request logs from the past 7 days on demand with no destination setup required.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings**, and then select **Configure Zone**. Select the **Logs** tab to configure Logpush jobs and download logs.

![Logpull interface in the Logs tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/b2c_rn_ecdn_logpull.png)

#### See Also

- [_Salesforce Help_: Configure Logpush and Logpull for an eCDN Zone (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_logs.htm&language=en_US)