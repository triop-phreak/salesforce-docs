---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe1a14dea8598d45c72870e3cff9805689f02460f32a38542e520fa1eca59a1
title: Reserved Characters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-reservedcharacters.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-reservedcharacters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc95d3af78f176fd257cb8d4d273e367e6208ebc51bbcbc820f6617a6de36590
products:
  - Salesforce Platform
---

# Reserved Characters

The single quote (’) and backslash (\\) characters are reserved in SOQL queries and must be preceded by a backslash to be properly interpreted.

Reserved characters, if specified in a `SELECT` clause as a literal string (between single quotes), must be escaped (preceded by the backslash \\ character) to be properly interpreted. An error occurs if you do not precede reserved characters with a backslash.

The following characters are reserved:

```soql
' (single quote)
\ (backslash)
```

For example, use the following SELECT statement to query the `Account.Name` field for “Bob's BBQ”:



```codesegment
SELECT Id
FROM Account
WHERE Name = 'Bob\'s BBQ'
```
