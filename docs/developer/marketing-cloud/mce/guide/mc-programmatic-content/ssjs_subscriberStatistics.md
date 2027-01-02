---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1505a7bb35b4eb7309bfaca1748d67603617207b125bb7f5caca1c30fd602ab5
title: Statistics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberStatistics.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberStatistics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 912e6f03d46cd4d96b0db5ad2eb60c2eef6214cdca79c9df968084fd4b5e39fc
products:
  - Marketing Cloud Engagement
---
# Statistics

Retrieves an object that contains send, click, and open statistics for a subscriber.

## Syntax

`Statistics()`

## Example

To use the `Statistics()` function, you must first initialize the subscriber object. Next, call the `Statistics()` function on the initialized object.

```
var subObj = Subscriber.Init("SubKey");
var subStats = subObj.Statistics();
```
