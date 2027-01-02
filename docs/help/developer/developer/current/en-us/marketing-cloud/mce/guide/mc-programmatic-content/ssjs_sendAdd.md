---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40be68f75c57b53940b1bb4dbe2816cf664a62482e343b7bf6c127d17e6e7356
title: Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53418ce08733e8ca780881712663eead4567dab540ca9da252db94ae895c490b
products:
  - Marketing Cloud Engagement
---
# Add

## Overview

Adds a new send to your account and returns the status of the send's creation

### Syntax

Add(1, 2, 3)

### Function Properties



| Ordinal | Type   |              | Description                                                                          |
| ------- | ------ | ------------ | ------------------------------------------------------------------------------------ |
| **1**   | string | **Required** | CustomerKey of email message to associate with send                                  |
| **2**   | array  | **Required** | Array of list IDs to associate with send                                             |
| **3**   | string | **Required** | Options to associate with the send, such as a different message subject or send time |

## Examples

This sample code adds a send to your account, which sends the specified email message to the provided lists:

```
var status = Send.Add("test_email", [ 12345, 12346 ]);
```

This sample code adds a send to your account, which sends the specified email message to the provided lists using the additional From name, From email address, and subject specified in the options variable:

```
var options = {
    FromName : "JSON Specified Name",
    FromAddress : "aruiz@example.com",
    Subject : "JSON Test Mail"
};

var status = Send.Add('test_email', [ 12345, 12346 ], options);
```
