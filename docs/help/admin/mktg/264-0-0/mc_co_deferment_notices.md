---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff86d3b95b36370fe74f0e71f7765e8ba7b178c2e8810209502e23c526c370b0
title: Deferment Notices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_deferment_notices.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_deferment_notices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c23ddc126937c668d1cd2e582d79c8bcf839cae7944612dc4a01de5b3eefda
description: Deferment occurs when an account using Marketing Cloud Connect for Marketing Cloud Engagement is unable to authenticate or contact Sales or Service Cloud when attempting to share tracking data or synchronizing data from Sales or Service Cloud.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Deferment Notices

Deferment occurs when an account using Marketing Cloud Connect for Marketing Cloud Engagement is unable to authenticate or contact Sales or Service Cloud when attempting to share tracking data or synchronizing data from Sales or Service Cloud.

When a customer initiates a send, the send is subscribed for tracking. In all Marketing Cloud Connect accounts, an email notification is sent to the designated internal recipient when Marketing Cloud Connect tracking encounters an issue that must be resolved.

When a customer synchronizes data from Sales or Service Cloud and a deferment occurs, the synchronization pauses for six hours. A message appears on the Sync Activity page.

The process repeats every six hours until resolution occurs.

Deferred accounts are sent an email outlining the reason, which can include the following:

- Invalid Credentials
    
    The connection between Engagement and Sales or Service Cloud couldn’t be completed due to invalid or expired credentials. Check and update the Salesforce System (Tracking) User credentials.
- Storage Limit Exceeded
    
    If your account is out of space, tracking can’t create records. To resolve this issue, delete data within your account or contact Salesforce to request more storage space. Manage tracking data easily using the Marketing Cloud Connect Tracking Data Management tool.
- Request Limit Exceeded
    
    If your account exceeds the Concurrent API limit, API calls to your org are suspended. Accounts are allotted a specific number of API calls, measured during any 24-hour period.

Consult the System Overview or “API Calls Made Within Last 7 Days” report to help investigate the reason for deferment.

#### See Also

- [Authentication Between Clouds](https://help.salesforce.com/s/articleView?id=mktg.mc_co_authentication.htm&release=264.0.0&type=5 "Connected App Authentication is a secure authentication mechanism used by Marketing Cloud Connect to connect from Marketing Cloud Engagement to Sales or Service Cloud. Now your users are authenticated automatically without Sales or Service Cloud user password management.")
- [API Request Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm)