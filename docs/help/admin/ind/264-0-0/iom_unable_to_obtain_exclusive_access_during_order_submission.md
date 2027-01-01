---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c8ff684af40a6efff134055a8253896228e36500c2f8ff50387ab40153179a5
title: Unable to Obtain Exclusive Access During Order Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_unable_to_obtain_exclusive_access_during_order_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_unable_to_obtain_exclusive_access_during_order_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18b79daf09fc8792e79b44cc08599d3f3c34131d6f58c532fb62e87b8125f9b
description: When multiple orders in the same account are submitted in parallel, they sometimes try to access the same parent records. They can't all access those records at the same time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Unable to Obtain Exclusive Access During Order Submission

When multiple orders in the same account are submitted in parallel, they sometimes try to access the same parent records. They can't all access those records at the same time.

Submit orders from the same account sequentially, rather than in parallel.

Or, you can write a custom batch job to identify and retry orders that fail in this situation.