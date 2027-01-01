---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00a9fe297cc363e33797d226b221b4fbd83649ee3fc0dfb1fc6b5bb3f23f3d03
title: "ApexGuru Antipattern: SOQL with Wildcard Filter"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_soql_with_wildcard_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_wildcard_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9edaf9c41b6eec921b5dfe305d1bf550eff1abea2504b46fd267034c271c622
description: Using a wildcard such as LIKE '%term in SOQL queries prevents the use of indexes and causes full-table scans. Full-table scans increase query execution time and CPU usage. Use indexed fields for filtering and optimized search strategies.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: SOQL with Wildcard Filter

Using a wildcard such as LIKE '%term in SOQL queries prevents the use of indexes and causes full-table scans. Full-table scans increase query execution time and CPU usage. Use indexed fields for filtering and optimized search strategies.

## Scope

Detection only

## Detection Example

```java
apex
SELECT Id, LastName, FirstName FROM Contact WHERE LastName LIKE '%smi'
```