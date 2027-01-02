---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad97905a5b845841556a61c97539e8a50bd5e83b937dc7228df90935049d36d9
title: Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailUpdate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailUpdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdae8706e9ca41178a756dc668d632beebf4b8dc559f0a7163fb50280c1ee825
products:
  - Marketing Cloud Engagement
---
# Update

## Overview

Updates an email based on the specified criteria.

### Syntax

Update(1)

### Function Properties



| Ordinal | Type   |              | Description                       |
| ------- | ------ | ------------ | --------------------------------- |
| **1**   | string | **Required** | Criteria used to search for email |

## Example

This sample code updates the Name and Subject attributes of the email to the specified value:

```
var myEmail = Email.Init("myEmail");
var status = myEmail.Update({ "Name": "Updated Name", "Subject" : "Updated Email Subject" });
```
