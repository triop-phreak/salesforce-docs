---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea2defe60b8bf93d3bd80e428dbfeb2eba8cbb6f4441e70839b1a9658d9e0b9
title: Why can some jobs exceed the output connector limit?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_troubleshoot_rolling_24_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_rolling_24_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faba414001d8808ea1293235131fe96800bf869ae2003dddd695dedab92de1ae
description: Salesforce Data Pipelines always completes output connector jobs even if the result exceeds the rolling 24-hour limit.
products:
  - Cross Cloud
release: "264"
---
# Why can some jobs exceed the output connector limit?

Salesforce Data Pipelines always completes output connector jobs even if the result exceeds the rolling 24-hour limit.

When a recipe or sync outputs data it does so under a rolling 24-hour limit. This limit is assessed when a job starts.

If the limit is exceeded, the job doesn’t start.

If the limit isn’t exceeded, the job starts and finishes, even if the job writes data that results in the limit being exceeded.

When the limit is exceeded, jobs fail until the amount of data written in the preceding 24-hours is below the limit.