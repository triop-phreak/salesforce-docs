---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d38910b3e3f6231b275680905d9a0f54be8b0646b141a8c58ecfeb00ce4ba0d7
title: Filter By Date Parts or Date Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-filter.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f369f460f278404df2dc5b04701785ad1b6b9f26afa148f44ba200a6479971d
products:
  - CRM Analytics
---

# Filter By Date Parts or Date Field

To filter by a date part, use the `WHERE` clause with the `EXTRACT()` function, and pass it the desired date parts (year, month, or day). To filter by a date field, use the `WHERE` clause with a logical operator.

This example filters by year.

```nolang
SELECT CloseDate
FROM "OpportunityFiscalEMTimezoned"
WHERE EXTRACT(YEAR FROM CloseDate) = 2014;
```

| CloseDate           |
| ------------------- |
| 2014-12-31 15:00:00 |
| 2014-12-30 16:00:00 |

This example returns CloseDate fields that occur on or before the given timestamp.

```nolang
SELECT CloseDate
FROM "OpportunityFiscalEMTimezoned"
WHERE CloseDate <= TIMESTAMP '2014-12-31 15:00:00';

```

| CloseDate           |
| ------------------- |
| 2014-12-30 16:00:00 |
