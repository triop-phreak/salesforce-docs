---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1bbb43dbfe0b18d009239e1070ac483f71c7765f082522ad49b4573f87a262a
title: Why is my data sync job failing with “string is too long” errors?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_troubleshoot_datasync_field_mismatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_datasync_field_mismatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf0636b4bcde13ddd9f0a58bc73c4dc70d3299050b4bd32695aa6e0fcbc74d3
description: Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why is my data sync job failing with “string is too long” errors?

Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.

The error message looks similar to this, although the details of the column differ based on the source data.

![The error message on the Data Manager Jobs tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_troubleshooting_strtoolong.png)

When this happens, a Salesforce admin with access to the source object needs to update the field length in the object.