---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7292919b1dd3af02362956f1811cb97e5844fdbd8ea84c8ae9b05b52787ebd92
title: Data 360 SOQL Query Results Are Limited to 12-MB at a Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_data_360_soql_12mb_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_data_360_soql_12mb_limit.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 644dd99f5b29780c9d91a62efaa5f138012b75315622c073a04aff634dddd997
description: To prevent large queries from crashing the app server, Data 360 limits Salesforce Object Query Language (SOQL) results to 12-MB. SOQL returns the results up to the size limit with a query more link to paginate through the rest of the results. If a single query result exceeds the size limit, SOQL rejects the query and you can’t retrieve the results.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Data 360 SOQL Query Results Are Limited to 12-MB at a Time

To prevent large queries from crashing the app server, Data 360 limits Salesforce Object Query Language (SOQL) results to 12-MB. SOQL returns the results up to the size limit with a query more link to paginate through the rest of the results. If a single query result exceeds the size limit, SOQL rejects the query and you can’t retrieve the results.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.