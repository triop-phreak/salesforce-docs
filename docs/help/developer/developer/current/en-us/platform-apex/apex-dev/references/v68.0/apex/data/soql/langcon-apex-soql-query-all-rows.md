---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811c6eca21f9a861c7b18f636b3d6b6ac0a24adf5aa67fd3232964076008805c
title: Querying All Records with a SOQL Statement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/soql/langcon-apex-soql-query-all-rows.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-query-all-rows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7984696183ccf5835e88bd0b61ed4b778c43e551e64e4ad3238791e6cc5f3c1
products:
  - Salesforce Platform
---

# Querying All Records with a SOQL Statement

SOQL statements can use the `ALL ROWS` keywords to query all records in an organization, including deleted records and archived activities. For example:



```apex
Assert.areEqual(2, [SELECT COUNT() FROM Contact WHERE AccountId = a.Id WITH USER_MODE ALL ROWS]);
```

You can use `ALL ROWS` to query records in your organization's Recycle Bin. You cannot use the `ALL ROWS` keywords with the `FOR UPDATE` keywords.
