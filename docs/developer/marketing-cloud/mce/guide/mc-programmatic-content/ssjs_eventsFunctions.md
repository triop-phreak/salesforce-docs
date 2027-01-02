---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c610111a989d2c6d78897d931613ff5f40a7fd1215cd4b38cd2fb350f68bc0b2
title: Events Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_eventsFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_eventsFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e02d4045d325d19c858974f40ef8fca5ace11a13833308a035da57570b13c0c5
products:
  - Marketing Cloud Engagement
---
# Events Functions

Use these functions to retrieve and use information related to specific events occurring as part of message sends. These events include bounces, forwards, not sent messages, and survey responses.

## Load

In your server-side JavaScript code, first load the core library using this syntax:

```
Platform.Load("core", "1");
```
