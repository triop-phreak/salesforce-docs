---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16963e19c8f43ce0101e6b7750522e7947efe34ce6143d5cc0fc2050fcf305ad
title: Using Regions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-classes-pattern-and-matcher-regions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-pattern-and-matcher-regions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d4fb53ed9228bc4a263c455b2cc619fc5e184d4dfd3db71d5f707f06e85671d
products:
  - Salesforce Platform
---

# Using Regions

A Matcher object finds matches in a subset of its input string called a _region_. The default region for a Matcher object is always the entirety of the input string. However, you can change the start and end points of a region by using the `region` method, and you can query the region's end points by using the `regionStart` and `regionEnd` methods.

The `region` method requires both a start and an end value. The following examples show how to set one value without setting the other.

## Set the start of the region explicitly; leave end unchanged.



```apex
MyMatcher.region(start, MyMatcher.regionEnd());
```

## Leave start unchanged; set the end of the region explicitly.



```apex
MyMatcher.region(MyMatcher.regionStart(), end);
```

## Reset start to the default; set the end of the region explicitly.



```apex
MyMatcher.region(0, end);
```
