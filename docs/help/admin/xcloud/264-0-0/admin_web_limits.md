---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78eae49af33b7fe434296c1d1eb5920c121d89de0a4c038a3446b5890a000ef
title: Web Request Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_web_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_web_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093fdbf954d36c0045f66487f2619a1bd4d95a358ea019bb77fc8d536b4e3ada
description: Limits for concurrent usage on web requests.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Web Request Limits

Limits for concurrent usage on web requests.

To ensure that resources are available for all Salesforce users, limits are placed on the number of long-running Web requests that one organization can send at the same time. Salesforce monitors the number of concurrent requests issued by all users logged in to your org and compares that number against the maximum limit. In this way, the number of concurrent requests is kept below the maximum limit. The limit ensures that resources are available uniformly to all orgs and prevents deliberate or accidental over-consumption by any one org.

If too many requests are issued by users in your org, you might have to wait until one of them has finished before you can perform your task. For example, assume that MyCorporation has 100,000 users. At 9:00 AM, each user requests a report that contains 200,000 records. Salesforce starts to run the report for all users until the maximum number of concurrent requests has been met. At that point, Salesforce refuses to take any additional requests until some of the reports have completed.

Similar limits are placed on requests issued from the API.