---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8fdd88a1738a6874f0f6d2ae24c908e417a7c08b96bbfe816cf8d198d51c448
title: Subscribers.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_listSubscribersRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_listSubscribersRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1e6346d3d54faa1f5a08e5a93049f51960c5c066a68e651f29ff06eb8b719ec
products:
  - Marketing Cloud Engagement
---
# Subscribers.Retrieve

## Overview

Retrieves a list of subscribers based on the passed filter. The call returns an EmailTypePreference value only if the call involves a single subscriber.

### Syntax

Subscribers.Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                  |
| ------- | ------ | ------------ | -------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for list subscribers |

## Example

This sample code returns a list of subscribers based on the specified criteria.

```
var myList = List.Init('MyList');
var subs = myList.Subscribers.Retrieve({Property:"CustomerID", SimpleOperator:"equals", Value:"TestList"});
```
