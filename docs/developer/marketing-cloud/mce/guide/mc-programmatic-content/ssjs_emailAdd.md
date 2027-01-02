---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16575aeb8108d6fb9b43fded53837d5221e86b0553f3fbf5b89ad4b058f9dc32
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_emailAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_emailAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e5b66d378fbab2cd3f52fd141b993ff80f6aa96429010dbc9c9e82b954be66
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new email to your account and returns an initialized object

### Syntax

Add(1)

### Function Properties



| Ordinal | Type   |              | Description                                 |
| ------- | ------ | ------------ | ------------------------------------------- |
| **1**   | object | **Required** | JSON object containing new email properties |

## Example

This sample code adds an email to your account:

```
var newMail = {
    "CustomerKey" : "test_email_key",
    "Name" : "Test Email",
    "CategoryID" : "123456",
    "HTMLBody" : "<b>This is a test email</b>",
    "TextBody" : "This is a test email",
    "Subject" : "Test Email Subject",
    "IsActive" : "true",
    "IsHTMLPaste" : "true",
    "Status" : "active",
    "EmailType" : "HTML",
    "CharacterSet" : "US-ASCII",
    "HasDynamicSubjectLine" : "false"
};
var myEmail = Email.Add(newMail);
```

The CategoryID value in the above code sample assigns the new email message to a specific folder. To save the new email message to the default folder in your account, remove the CategoryID value entirely.
