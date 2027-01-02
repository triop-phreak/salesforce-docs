---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 473f9bc62786c29af49b233973036fede7100eafd24d7bdb45b5c24efd874c25
title: Send Classification Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendClassificationFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendClassificationFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75a616a61f47a9d51fc96f2a6b2822f3c2202c3e43f32bec098c0c399518b622
products:
  - Marketing Cloud Engagement
---
# Send Classification Functions

Use the Send Classification Server-side JavaScript functions to retrieve information about the send classifications used as part of the email sends.

## Load

In your server-side JavaScript code, first load the core library using this syntax:

```
Platform.Load("core", "1");
```
