---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b95336b93e117cb114181480227bb1dfd776ca020f751c228329d000193eb5f
title: Tracking.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountTrackingRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountTrackingRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69db1dde94cae2bf806c17b473763c1252438c8ab5f6016cddddf2b6f93abddd
products:
  - Marketing Cloud Engagement
---
# Tracking.Retrieve

## Overview

Returns an array of tracking data related to the accounts specified by the passed filter argument

### Syntax

Tracking.Retrieve(1)

### Function Properties



| Ordinal | Type   |     | Description                         |
| ------- | ------ | --- | ----------------------------------- |
| **1**   | string |     | Criteria used to search for account |

## Example

This sample code retrieves an array of tracking data for the accounts based on the specified filter criteria:

```
var acctTracking = Account.Tracking.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"MyAccount"});
```
