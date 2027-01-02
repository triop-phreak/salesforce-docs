---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 277ecb362251fd9b26f57747b394e9f5abf701afd4d31e658ba74804bff30fab
title: convertTimezone()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-convert-time-zone.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-convert-time-zone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfb94f2ed600b0774832305b077ba02fbe7dca5b1a1e896ba3bda5ab4f5f8830
products:
  - Salesforce Platform
---

# convertTimezone()

SOQL queries in a client application return dateTime field values as Coordinated Universal Time (UTC) values. You can use `convertTimezone()` in a date function to convert dateTime fields to the user’s time zone.

For example, you could use the `convertTimezone(dateTimeField)` function to find the sum of the `Amount` values for all your opportunities for each hour of the day, where the hour is converted to the user's time zone.



```soql
SELECT HOUR_IN_DAY(convertTimezone(CreatedDate)), SUM(Amount)
FROM Opportunity
GROUP BY HOUR_IN_DAY(convertTimezone(CreatedDate))
```

Note that you can only use `convertTimezone()` in a date function. The following query doesn't work because there is no date function.

```soql
SELECT convertTimezone(CreatedDate)
FROM Opportunity
```
