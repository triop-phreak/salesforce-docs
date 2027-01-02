---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4165c1f217c2126311e7249957ca65ba86a205b0d5c37ff89d90c520f42c452
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 112fa8a38718cca5314116f8ce37fb0046868bea20237503fb881dec70258587
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates the account and returns a status

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                            |
| ------- | ------ | ------------ | -------------------------------------- |
| **1**   | string | **Required** | Attributes regarding account to change |

## Example

This sample code changes the password of the account user specified by the external key.

```
var acctUser = AccountUser.Init('myAccountUser', 123456789);
var status = acctUser.Update({ "Password" : "XXXXX" });
```
