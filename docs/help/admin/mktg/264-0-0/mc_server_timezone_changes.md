---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14e01ad99c378cb8e4f2c72e7a562e027b282df514443d818b45552253b78e3
title: Server Time Zone Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_server_timezone_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_server_timezone_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f0cc35f322905f930bee82e450bca99ed43b94dc69117349b90f2b5b5b20654
description: Marketing Cloud Engagement servers use the Central Standard Time zone (CST), but don’t observe Daylight Savings Time (DST).
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Server Time Zone Changes

Marketing Cloud Engagement servers use the Central Standard Time zone (CST), but don’t observe Daylight Savings Time (DST).

## Further Daylight Savings Time Impact

Systems always remain on Central Standard Time and never change to or from Central Daylight Time in March and November, respectively. Systems are always -0600 from GMT at all times of the year.

## Synchronize Local System Clocks with UTC Time

If necessary, synchronize your local system clocks with the UTC time.

If your local clocks are deployed on Amazon Web Services, use Network Time Protocol (NTP) sources. See [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/).

If your local clocks are deployed outside of Amazon Web Services, use one of the NIST Internet Time Servers. See [NIST Internet Time Service (ITS)](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Note: For Indianapolis teams in the Central Standard Time zone, servers are one hour behind during winter, but are two hours behind during spring, summer, and fall while observing Eastern Daylight Time (EDT).