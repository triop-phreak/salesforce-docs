---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd3c57e7fa15e8fd94a293f464f072c8a8ae2193a53e701cb8a04d236db65e4e
title: CheckContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailCheckContent.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailCheckContent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c2be66c89a01e32724673001820f0f5b1bc683bf6421a75d2bec8f51b4495f4
products:
  - Marketing Cloud Engagement
---
# CheckContent

## Overview

Runs content checks on the initialized email and returns a JSON object indicating the result of the content check and any identified issues

### Syntax

CheckContent()

## Example

This sample code calls CheckContent() on the initialized email object and writes out the results from the returned JSON object:

```
var myEmail = Email.Init("myEmail");
var results = myEmail.CheckContent();
Write(results.Task.CheckPassed);
Write(results.Task.ResultMessage);
```
