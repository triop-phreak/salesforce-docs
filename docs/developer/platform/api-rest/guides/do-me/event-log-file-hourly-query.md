---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29423fb99651d2eab462340aa62ab532509c1f0a2d32ffa7fdc645fad699a730
title: Query Hourly Event Log Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/event-log-file-hourly-query.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/event-log-file-hourly-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1683242adc53c90d92ea5f944b8843f00ca607eea19b420c78331ee73c82aaf3
products:
  - Salesforce Platform
---

# Query Hourly Event Log Files

You query hourly event log files in the same way you query 24-hour log files.

Suppose you’re an administrator. Your Chief Security Officer asks you to identify who modified specific accounts and opportunities in the past two hours. You query the hourly URI event log files using the EventLogFile object to review the page requests and request status. Because EventLogFile also returns 24-hour log files, use this SOQL syntax to filter out the 24-hour log files.

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/query?​q=SELECT+Id+,​+EventType+,​+Interval+,+LogDate+,​+LogFile+​FROM+EventLogFile+​WHERE+EventType+=+'URI'+​AND+Interval+=+'Hourly' -H "Authorization: Bearer token"
```

In the query, `Interval=Hourly` makes sure that only hourly event log file data is returned. Alternatively, you can use `Sequence` to filter out 24-hour event log files (`Sequence!=0`). To get both hourly and 24-hour files, use `Sequence>=0`.

If your sandbox org has URI events, you see log file records in your query results. You can also download the event log files to review the data in a CSV file. For more information, see [Trailhead: Download and Visualize Event Log Files](https://trailhead.salesforce.com/event_monitoring/event_monitoring_download).

