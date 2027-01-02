---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 759dfe911197088c9d4fd9575f650f9ae182bf81c77d52e7e709a90678c97e62
title: Understand Location Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-understand-location.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-understand-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a56be79cbe95b6e30d9033e6304314274e358dad6e67497eba33299fe800e76
products:
  - Work.com
---

# Understand Location Data

Work.com uses Location to associate Employees to physical and abstract locations. Existing solutions may already have an alternate data model that tracks employee locations. To apply the full power of Work.com, solutions may need to correlate or synchronize their data with Location data.

Locations can be physical sites, such as a building, a farm, a factory, or any location where your employees normally congregate during their regular workday. Locations can also be abstractions, representing an aggregation of child locations that should be viewed together because of a shared characteristic, such as locations belonging to the same sales region. If your solution already uses a different entity or data source to define locations, and you need to correlate this information with Work.com, you'll need to synchronize your data with the Location object. Synchronization strategies similar to those described for synchronizing Employee data can also be used for Location data.

## Querying the Location Hierarchy

Because Location is modeled and used as a hierarchical tree structure, it's important to be able to efficiently query subtrees within it. This is made possible using the `wkcc__LocationPath__c` field, along with the Location trigger. `wkcc__LocationPath__c` is of the form “`<level one id>,<level two id>,<level three id>`”, and so forth.

**important:** Treat `wkcc__LocationPath__c` as a read-only field. Only Salesforce should modify the location path for a location.

The following SOQL example queries for a subtree in a Location hierarchy.

```soql
SELECT Id, Name, wkcc__LocationPath__c FROM Location 
WHERE wkcc__LocationPath__c LIKE '1314R000000PZ0eQAG,1314R000000PZ0jQAG,%'

```

A normal flow would be to query for the location at the top of the subtree you're interested in, and then query as:

```apex
Schema.Location parentLoc = [SELECT Id, wkcc__LocationPath__c FROM Location 
    WHERE LocationLevel = 2 LIMIT 1];
String parentLikeClause = parentLoc.wkcc__LocationPath__c + ',%';
List<Schema.Location> locs = [SELECT Id, Name, wkcc__LocationPath__c FROM Location 
    WHERE wkcc__LocationPath__c LIKE :parentLikeClause];
```

**See Also**  


-   [Location](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-location.md)

-   [Command Center Data Triggers](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-data-triggers.md)
