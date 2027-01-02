---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06de85ffa27eb5d4c2f67878013dd8200a885d9c9ea88aedc29bccf54a550b5f
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437caafe2d3d0d197b7b64bb2aa594c90380e39c0eb96e8966f30869976423b9
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves an account user based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type    |              | Description                              |
| ------- | ------- | ------------ | ---------------------------------------- |
| **1**   | options | **Required** | Criteria used to search for account user |

## Example

This sample code retrieves an account user based on the specified filter criteria:

```
var accountUser = AccountUser.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"MyAccount"});
```
