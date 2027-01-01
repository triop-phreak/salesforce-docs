---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aa962a0458ae6d8d71ea31b02e050e3fafea2b2a2868fff6d9129f2e2ed7107
title: Troubleshoot Simple Start Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_troubleshoot_simple_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_troubleshoot_simple_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4fbfb376f3750be178a19f909655ba6017be2f37b37f736c83598c31be58ab4
description: Get tips for solving the most common Simple Start errors.
products:
  - Data 360
release: "264"
---
# Troubleshoot Simple Start Errors

Get tips for solving the most common Simple Start errors.

 
| Error | Troubleshooting Suggestions |
| --- | --- |
| Data doesn’t appear in your data lake objects (DLOs) for Simple Start enabled orgs. | To prevent credit consumption, Simple Start creates data streams in an inactive state. You must manually activate the data streams to begin data ingestion. |
| An error occurs during the metadata sync process. | Confirm that your home org connection remains active. Verify that you have the required permissions in the source Salesforce CRM org to access the Metadata API, including the global "View All" access for objects and fields. |