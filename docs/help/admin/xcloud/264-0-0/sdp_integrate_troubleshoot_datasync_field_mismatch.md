---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aefab8bbfc70eb1235309bd0762d500042fe11b0c256963296106eb54950c97
title: Why is my data sync job failing with “string is too long” errors?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_troubleshoot_datasync_field_mismatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_datasync_field_mismatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f090a2bc93f9df9ce36bdc390ff08bc0bf4f7572bca1f48436c0725d00eb734
description: Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.
products:
  - Cross Cloud
release: "264"
---
# Why is my data sync job failing with “string is too long” errors?

Data sync updates can fail with field length errors that occur when the size of the data defined in the Salesforce object doesn’t match the size of the data in data sync.

The error message looks similar to this, although the details of the column differ based on the source data.

![The error message on the Data Manager Jobs tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_troubleshooting_strtoolong.png)

When this happens, a Salesforce admin with access to the source object needs to update the field length in the object.