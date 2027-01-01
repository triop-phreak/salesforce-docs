---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db50e65483b600828dd2b8b1199631a71caed8841cfb54a2f9a3eba8eaaf00d1
title: Salesforce Big Object Support in CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_salesforce_extract_transformation_big_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_salesforce_extract_transformation_big_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6bbefcfc2e53d68639cdfffac134f85c420fc82b0a1eac64ac990af22a7875c
description: The sfdcDigest transformation can extract data from standard and custom big objects in Salesforce, with or without data sync enabled. Consider these limitations for big objects before you configure extraction.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Salesforce Big Object Support in CRM Analytics

The sfdcDigest transformation can extract data from standard and custom big objects in Salesforce, with or without data sync enabled. Consider these limitations for big objects before you configure extraction.

- Incremental data sync isn’t supported, so a full sync is performed every time data sync runs.
- Filtering is supported only on primary key fields.
- Custom big object names must end in \_\_b
- These standard big objects are supported.
    - BigObjectCounter
    - EngagementHistory
    - FeedRead
    - FeedSentimentAnalysis
    - FeedSentimentFeedbacks
- The sfdcDigest transformation uses the Bulk API to extract data from Salesforce objects, and so it’s subject to Bulk API limits.
    - When a large amount of data is extracted from a big object, a maximum of 15 result files are created. The Bulk Query stops when this 15-file limit is reached, even if the extract isn’t complete. Each extracted file is limited to 1 GB of data.
    - The total number of big object records that can be extracted from the Bulk API is limited to 70 million rows across all files in the dataset. The number of rows varies based on the number and size of columns in the big object being queried.
    - Each batch can run for up to 10 minutes or 1 GB of data, whichever limit is reached first.