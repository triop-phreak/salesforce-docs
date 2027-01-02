---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6ba9a659da8009fab0932b45a4c8b571254c530a50ac55cbbd92adcbb202adf
title: Validate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailValidate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailValidate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c93570b14f61ef73455ea2274146d0bca33660ad4483baf49bfa60e23a709d1
products:
  - Marketing Cloud Engagement
---
# Validate

## Overview

Runs validation checks on the initialized email and returns a JSON object indicating the result of the validation and any identified issues

### Syntax

Validate()

## Example

This sample code calls Validate() on the initialized email object and writes out the results from the returned JSON object:

```
var myEmail = Email.Init("myEmail");
var results = myEmail.Validate();
Write(results.Task.ValidationStatus);
Write(results.Task.ValidationMessages);
```
