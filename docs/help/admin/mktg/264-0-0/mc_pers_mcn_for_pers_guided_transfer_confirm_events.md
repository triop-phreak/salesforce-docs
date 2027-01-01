---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 640f6cb8ef281794fae55e43ea98e7281804cac4dd6afad0c9a6d1ebb78eeeec
title: Confirm That Data 360 Is Receiving Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_confirm_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_confirm_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ee1573e87a14952a35c93d59c63cc1a1d66b21aba792b008e53db9d94aa74d3
description: After your website loads your converted Marketing Cloud Personalization sitemap, verify that web engagement events from your site are arriving in Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Confirm That Data 360 Is Receiving Events

After your website loads your converted Marketing Cloud Personalization sitemap, verify that web engagement events from your site are arriving in Data 360.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Events take several minutes to arrive in Data 360.

To check engagement events:

1. Visit a page on your website that the sitemap covers, so that the browser sends an engagement event.
2. In Data 360, in the data space that you deployed into, confirm that new records are arriving in these DMOs.
    
    - The web engagement DMOs
    - The Individual DMO: `ssot__Individual__dlm` in the default data space, or the prefixed equivalent in another data space

#### See Also

- [Troubleshoot the Guided Transfer Process](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_troubleshooting.htm&release=264.0.0&type=5 "Find causes and resolutions for common issues when you connect your Marketing Cloud Personalization dataset, deploy metadata, or send your sitemap during a guided transfer.")