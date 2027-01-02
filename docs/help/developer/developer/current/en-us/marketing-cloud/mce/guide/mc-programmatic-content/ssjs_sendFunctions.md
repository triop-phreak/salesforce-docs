---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78ed971bfb2d284d3bb53e231ac3af01e8c54e304dd96634528f1f24f89a4b19
title: Send Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_sendFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_sendFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c37f2c1b0d09f4c07bbb025f3282ca334df537fde6c0608c7ac421ad1bdba7c
products:
  - Marketing Cloud Engagement
---
# Send Functions

These functions allow you to access and control how emails are sent from your Marketing Cloud Engagement account.

## Load

In your server-side JavaScript code, first load the core library using the syntax below:

```
Platform.Load("core","1");
```

Use this sample code as a model for your own server-side JavaScript code.

## Initialization

To interact with an existing send via server-side JavaScript, you must first initialize the object. This code initializes a send with a send ID of 12345:

```
var s = Send.Init(12345);
```

Once you initialize the send, you can use the other applicable functions.
