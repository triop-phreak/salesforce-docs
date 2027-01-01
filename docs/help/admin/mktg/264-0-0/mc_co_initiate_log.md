---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6f1b318468db757aac38e1dba3e3bedfa1d40c0a6bc5bb2c7839b52c29bb261
title: Initiate Logging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_initiate_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_initiate_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 855a074b765a37c83c0f86821e2ec99b1bdecf83b5b26e31e81efe62efb26b2d
description: Marketing Cloud Connect for Marketing Cloud Engagement includes an option for logging all package-related API calls and associated details, which is useful for monitoring and troubleshooting. Enable the log through the Marketing Cloud Connect Configuration page.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Initiate Logging

Marketing Cloud Connect for Marketing Cloud Engagement includes an option for logging all package-related API calls and associated details, which is useful for monitoring and troubleshooting. Enable the log through the Marketing Cloud Connect Configuration page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_important.png)

Important Marketing Cloud Connect retired this logging capability with the 234.0 Package release. We recommend these alternatives to troubleshoot your integrations:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Logging is disabled 60 minutes after it’s enabled.

1. In Sales or Service Cloud, navigate to **Setup** object.
2. Click **Apex Jobs**.
3. In the Apex Class column, review entries for triggered sends or JBIntBulkManager, which is the Journey Builder Entry Event.
    1. If you can’t find these entries, it’s likely that the records aren’t meeting the injection or trigger criteria. There can also be an issue in the evaluation process, such as custom triggers or flow errors.
    2. If these entries show that injection or sending still isn’t happening, it’s likely that there’s a configuration issue or that the contact is being rejected by the journey or that they’ve unsubscribed.