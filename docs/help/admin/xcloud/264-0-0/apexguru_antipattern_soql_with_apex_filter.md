---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f878fb0734f26438f0baf72e6f7b97576eccb39cc08d97aa64cddc2fc230fed
title: "ApexGuru Antipattern: SOQL with Apex Filter"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_soql_with_apex_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_apex_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a4db59bd3253a5284de6d636c815aeb5c00d521e5e8f071f5b18aeeeae38c27
description: Executing SOQL queries without a WHERE clause or LIMIT statement and filtering them in Apex retrieves unnecessary data. This process increases memory and CPU usage and can lead to overall system performance and governor limit issues.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: SOQL with Apex Filter

Executing SOQL queries without a WHERE clause or LIMIT statement and filtering them in Apex retrieves unnecessary data. This process increases memory and CPU usage and can lead to overall system performance and governor limit issues.

## Scope

Detection and recommendation

## Detection Example

```java
List<Custom_Object__c> records = [
    SELECT Id, Name, Category__c, Amount__c, Status__c, 
        Priority__c, Type__c 
    FROM Custom_Object__c
];
List<Custom_Object__c> filteredRecords = new List<Custom_Object__c>();
for (Custom_Object__c record : records) {
    if (record.Status__c == 'Open' || record.Status__c == 'Pending') {
        filteredRecords.add(record);
    }
}
```

## Recommendation

To minimize data volume and improve query efficiency, avoid postprocessing and filtering in Apex. Apply filters directly in the SOQL query using `WHERE` clauses and restrict results using `LIMIT` statements. This recommendation prevents Central Processing Unit (CPU) and memory limit breaches.

```java
List<Custom_Object__c> filteredRecords = [
     SELECT Id, Name, Category__c, Amount__c, Status__c, 
        Priority__c, Type__c 
    FROM Custom_Object__c 
    WHERE Status__c = 'Open' 
       OR Status__c = 'Pending'
];
```