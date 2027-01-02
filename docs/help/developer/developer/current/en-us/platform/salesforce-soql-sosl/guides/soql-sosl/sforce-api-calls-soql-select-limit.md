---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b9076f737f178b48161f970c3acc55fe436a1a319b98fa14f81045ab89a027
title: LIMIT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-limit.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c1823aa6049a84cf9ba6cd00fdccef9bec5d0b3b0e40fe2c2ebc478bb3bce6b
products:
  - Salesforce Platform
---

# LIMIT

`LIMIT` is an optional clause that can be added to a `SELECT` statement of a SOQL query to specify the maximum number of rows to return.

The syntax for `LIMIT` is:

```soql
SELECT fieldList
FROM objectType
[WHERE conditionExpression]
  [LIMIT numberOfRows]
```

For example:



```codesegment
SELECT Name
FROM Account
WHERE Industry = 'Media' LIMIT 125
```

This query returns the first 125 Account records whose Industry is `Media`.

You can use `LIMIT` with `count()` as the fieldList to count up to the maximum specified.

You can't use a `LIMIT` clause in a query that uses an aggregate function, but does not use a `GROUP BY` clause. For example, the following query is invalid:



```soql
SELECT MAX(CreatedDate)
FROM Account LIMIT 1
```
