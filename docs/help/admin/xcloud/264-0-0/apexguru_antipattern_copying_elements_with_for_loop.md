---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67463971a0ee98633e0ccb360a8d11cbcad406361f96719605fe37ccb46716c5
title: "ApexGuru Antipattern: Copying List or Set Elements Using a For Loop"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipattern_copying_elements_with_for_loop.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_copying_elements_with_for_loop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9a8d7fd2e5d2735df1f1dbdfe04e8dafb4032b79639217de5db06ae7dd7f940
description: Using a For loop to copy parts of a list or set takes more CPU time and can cause governor limit breaches, especially with large datasets. Instead, Apex provides the addAll() method to copy elements efficiently in a single operation, improving both performance and code clarity.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipattern: Copying List or Set Elements Using a For Loop

Using a For loop to copy parts of a list or set takes more CPU time and can cause governor limit breaches, especially with large datasets. Instead, Apex provides the addAll() method to copy elements efficiently in a single operation, improving both performance and code clarity.

## Scope

Detection and recommendation

## Detection Example

The developer is manually iterating over `attachmentPresentIdsCassic` to copy each `Id` into `attachmentPresentIds`.

```java
for (Id ids : attachmentPresentIdsCassic){
    attachmentPresentIds.add(ids);
}
```

## Recommendation

The recommended fix replaces this manual loop with the built-in `addAll()` method, which copies the entire collection in one step.

```java
attachmentPresentIds.addAll(attachmentPresentIdsCassic);
```