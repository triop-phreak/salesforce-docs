---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e0df2c98df945d2c1f867a94b91f0d59e5b5e3e3a0934ad4aec720e7b6c1935
title: Remove
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailRemove.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailRemove.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 264fb7ed7c1c7f75a28fee205cf08425a3489d9412fac94ee31bf80e323ab377
products:
  - Marketing Cloud Engagement
---
# Remove

## Overview

Removes a previously initialized email

### Syntax

Remove()

## Example

This sample code deletes the email with the external key myEmail:

```
var myEmail = Email.Init("myEmail");
myEmail.Remove();
```
