---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cdf3462455f08ae5335dfdb6db887342a9f71e8ddce4156b05541f956b5e0b7
title: Filter by a Custom Fiscal Year
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-cfy-filter.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-cfy-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b9e3f5e296d431ddf3f3a738704ee3741a1aac40698483211653d073e7a9b17
products:
  - CRM Analytics
---

# Filter by a Custom Fiscal Year

Here’s how to filter by a custom fiscal year date.

## Example

```nolang
q = load "opportunities";
q = filter q by date('CreatedDate_Year', 'CreatedDate_Month', 'CreatedDate_Day') in ["current fiscal_year".."current_fiscal_year"];
q = group q by 'CreatedDate_Year_Fiscal';
q = foreach q generate
   'CreatedDate_Year_Fiscal' as 'Fiscal Year',
   count() as 'count';
q = order q by 'CreatedDate_Year_Fiscal' asc;
q = limit q 2000;
```

Here’s the query output.

| Fiscal Year | Count |
| ----------- | ----- |
| 2020        | 1     |
