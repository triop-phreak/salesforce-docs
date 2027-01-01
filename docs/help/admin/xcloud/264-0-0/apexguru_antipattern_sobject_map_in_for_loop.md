---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a158faba4fd8a2164ab6431ee3f6c045751d92efc4e2a06c7e804e038f5464
title: "ApexGuru Antipattern: SObject Map in a For Loop"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_sobject_map_in_for_loop.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_sobject_map_in_for_loop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9cf0858c1b15756c7e49669bd8665f9f1fdf196fd64936c59b2144c055f29f2
description: Building Map<Id, sObject> in a For loop inserts one record at a time. This query fetches all Custom Object__c records without filtering, which causes extra CPU usage. Filtering later in Apex boosts memory use, risks overflow, and slows performance. Instead, use Apex's map constructor or putAll().
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: SObject Map in a For Loop

Building Map<Id, sObject> in a For loop inserts one record at a time. This query fetches all Custom Object\_\_c records without filtering, which causes extra CPU usage. Filtering later in Apex boosts memory use, risks overflow, and slows performance. Instead, use Apex's map constructor or putAll().

## Scope

Detection and recommendation

## Detection Example

This code manually loops through each sObject and inserts it into the map using `put()`, which adds unnecessary CPU overhead.

```java
Map<Id, Account> accMap = new Map<Id, Account>();
for (Account acc : [SELECT Id, Name FROM Account]) {
    accMap.put(acc.Id, acc);
}
```

## Recommendation

Increase map creation efficiency by using list constructor.

```java
List<Account> accs = [SELECT Id, Name FROM Account];
Map<Id, Account> accMap = new Map<Id, Account>(accs);
```

If you’re working with large results or paginated queries, use `putAll()` outside of the loop.

```java
Map<Id, Account> accMap = new Map<Id, Account>();
for (List<Account> accs : [SELECT Id, Name FROM Account]) {
    accMap.putAll(accs);
}
```