---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd697b79b222514a0b739c28d62a94a08ddb5b3fbd139a174a0517b28cdb6867
title: "ApexGuru Antipattern: Sorting in Apex"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_sorting_in_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_sorting_in_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 429414fec043d80b9360efd2ea96e7306f48060b5bdf73b856a109542d4443ca
description: Sorting records in Apex code uses more central processing unit (CPU) time and can exceed governor limits. This is especially true for large datasets. Using Apex to sort can also lead to heap-size overflows and degraded query performance.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: Sorting in Apex

Sorting records in Apex code uses more central processing unit (CPU) time and can exceed governor limits. This is especially true for large datasets. Using Apex to sort can also lead to heap-size overflows and degraded query performance.

## Scope

Detection and recommendation

## Detection Example

```java
List<Contact> conlist = [SELECT Id,BillingState FROM Contact];

conlist.sort();
```

## Recommendation

Use the `ORDER BY` clause in SOQL to delegate sorting to the database layer.

```java
List<sObject> conlist = [SELECT Id, BillingState FROM Contact ORDER BY BillingState];
```