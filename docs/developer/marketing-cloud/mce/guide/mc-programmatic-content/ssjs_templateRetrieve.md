---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3635f1b1ff3bfc2e971d5ec4f9704435352b14bbbc401620bea21ce7e64877e7
title: Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_templateRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_templateRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daf7e4c2069bb1ea9bf0c559bcea24112b79967a1afc1b865ff2ddad6e4b99f6
products:
  - Marketing Cloud Engagement
---
# Retrieve

## Overview

Retrieves a template based on the specified criteria

### Syntax

Retrieve(1)

### Function Properties



| Ordinal | Type   |              | Description                                                                         |
| ------- | ------ | ------------ | ----------------------------------------------------------------------------------- |
| **1**   | string | **Required** | JSON object or filter expression containing criteria used to search for the account |

## Examples

This sample code retrieves a template based on the specified filter criteria:

```
var getTemplate = Template.Retrieve({Property:"CustomerKey",SimpleOperator:"equals",Value:"MyTemplate"});
```

This sample code queries across all applicable accounts and retrieves a template based on the filter criteria:

```
var query = {};

query.Filter = '{Property:"CustomerKey",SimpleOperator:"equals",Value:"MyTemplate"}';
query.QueryAllAccounts = true;

var getTemplate = Template.Retrieve(query);
```
