---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ec5531f24b41a5824e7f0da73b616e49b4a20562c5911185d5b3030db9301e1
title: Activate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserActivate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserActivate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a70c4cb20f2fc2ede22b1f56b6fcf071987b9bc4962a5e657666b76ad7f1284b
products:
  - Marketing Cloud Engagement
---
# Activate

## Overview

Activates an account user

### Syntax

Activate()

## Example

This sample code initializes a specific account and activates that account:

```
var acctUser = AccountUser.Init('myAccountUser', 123456789);
var status = acctUser.Activate();
```
