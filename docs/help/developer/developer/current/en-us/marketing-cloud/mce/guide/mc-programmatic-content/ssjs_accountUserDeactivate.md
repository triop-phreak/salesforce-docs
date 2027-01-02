---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a104851e71d4d40c8de5b390d209a4158ad9bc03326e7ae0f9ee3a24b9c4192a
title: Deactivate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserDeactivate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserDeactivate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f730aef7e6cd3d80ccad0010d926059f1faf7bfc5db82f447630950ef034f24e
products:
  - Marketing Cloud Engagement
---
# Deactivate

## Overview

Deactivates an account user

### Syntax

Deactivate()

## Example

This sample code initializes a specific account and deactivates that account.

```
var acctUser = AccountUser.Init('myAccountUser', 123456789);
var status = acctUser.Deactivate();
```

You can’t delete an account user via server-side JavaScript.
