---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa84ddc127ada14ba4f62b8a8077445008fdccab52d4e7cdca963e9b240fdac
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10d00881d9b9885c5edfa0d0b5556c94866af4e8c62890104c78e10a93f3b310
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieve an account based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                                                                                                           |
| ------- | ------ | ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | **Required** | Criteria used to search for the account. Use a filter expression or a JSON object containing filter and additional search parameters. |

## Examples

This sample code retrieves an account based on the specified filter criteria:

```
var getAcct = Account.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"MyAccount"});
```

This sample code queries across all applicable accounts and retrieves an account based on the filter criteria:

```
var query = {};

query.Filter = '{Property:"CustomerKey",SimpleOperator:"equals",Value:"MyAccount"}';
query.QueryAllAccounts = true;

var getAcct = Account.Retrieve(query);
```
