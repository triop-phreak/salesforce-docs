---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a10f65ed31665a71ed8bc011d163e07cc2c02e72538f05468464a8616d8dea92
title: CancelSend
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendCancelSend.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendCancelSend.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4943c416efd54ebf47a9ea16788723143b2c01e8008d2867a61c7dabc343978
products:
  - Marketing Cloud Engagement
---
# CancelSend

## Overview

Attempts to cancel a currently existing send

### Syntax

CancelSend()

## Examples

This sample code demonstrates how to perform this against an initialized send:

```
var mySend = Send.Init(12345);
var status = mySend.CancelSend();
```
