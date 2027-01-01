---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8e64bf0fcc5f71d03fc8ea23f4a3476887fff664444bc781db8b9c92efcaaa6
title: Why can some jobs exceed the output connector limit?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_troubleshoot_rolling_24_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_rolling_24_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 113b1a27f96afe283d7092579d8e97a6fe23c59f4c8a46e8a19dbd6c7daf7f43
description: CRM Analytics always completes output connector jobs even if the result exceeds the rolling 24-hour limit.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why can some jobs exceed the output connector limit?

CRM Analytics always completes output connector jobs even if the result exceeds the rolling 24-hour limit.

When a recipe or sync outputs data it does so under a rolling 24-hour limit. This limit is assessed when a job starts.

If the limit is exceeded, the job doesn’t start.

If the limit isn’t exceeded, the job starts and finishes, even if the job writes data that results in the limit being exceeded.

When the limit is exceeded, jobs fail until the amount of data written in the preceding 24-hours is below the limit.