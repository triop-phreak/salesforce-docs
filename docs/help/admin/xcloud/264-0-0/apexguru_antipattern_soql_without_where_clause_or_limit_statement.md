---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38a507180852f28b857173c75211f2aeab7861cbafb63db6dffa40b922bcb79f
title: "ApexGuru Antipattern: SOQL Without a WHERE Clause or LIMIT Statement"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_soql_without_where_clause_or_limit_statement.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_without_where_clause_or_limit_statement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a1b47316eb0f4988cd622f836030e6e2662e2b7bb847d6e54ff2f58fd12f4b
description: Executing SOQL queries without a WHERE clause or LIMIT statement can retrieve too many records, leading to governor-limit breaches for the number of rows returned. To restrict the amount of data returned, include a WHERE clause or LIMIT statement in SOQL queries.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: SOQL Without a WHERE Clause or LIMIT Statement

Executing SOQL queries without a WHERE clause or LIMIT statement can retrieve too many records, leading to governor-limit breaches for the number of rows returned. To restrict the amount of data returned, include a WHERE clause or LIMIT statement in SOQL queries.

## Scope

Detection only

## Detection Example

```java
apex
  [SELECT Id, Name FROM Account];
```