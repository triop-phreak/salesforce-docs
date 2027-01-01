---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73f7762bee69fdfea471fe598acb51408dcec7509d74a7c4c5607047dd51ee4c
title: Log Center Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_log_center_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_log_center_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eeb30785aaf04877f13c954f0e5833b4fd3871418d41b9ef27e651f7969ab4a
description: Use B2C Commerce Log Center to search logs with custom searches. You configure a search with query filters from categories such as period, message severity, issue type, key words, specific text, and other attributes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Log Center Search

Use B2C Commerce Log Center to search logs with custom searches. You configure a search with query filters from categories such as period, message severity, issue type, key words, specific text, and other attributes.

Open Log Center Search to query logs for your tenant realm. The page lists the results of the last completed search. Log Center opens on the dashboard. Use search when you need to investigate a specific request or message.

Logs are available to view from one minute to the past 14 days. Log Center’s high volume processing, supports daily log volume and data retention limits. For PIGs, log volume is set using a tenant tier structure. For SIGs, the log volume default is 1 million per day with a maximum limit of 2 million per day. Request log volume increases for both PIG and SIG environments.

- **[Keyword Search in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_keyword_search_in_log_center.htm&release=264.0.0&type=5)**  
    Use keyword search in B2C Commerce Log Center to find the logs that contain certain terms. When you enter text or an ID in the text message, the search looks several places. It looks in the text message, activity ID, category name, thread name, and message stack trace. When you click the Search icon, the results appear in a list. The severity panel to the left shows the number of issues per severity that contain the text or ID. If the severity is selected as a filter on the left side, the keyword/ID search is restricted to a particular severity.
- **[Configure and Run a Log Center Search](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_and_run_log_center_search.htm&release=264.0.0&type=5)**  
    Search for messages from system and custom code in B2C Commerce Log Center.
- **[Save a Search Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_save_a_search_rule.htm&release=264.0.0&type=5)**  
    Save search filter settings in B2C Commerce Log Center to use when needed. For example, use a search rule to set up recurring notifications.