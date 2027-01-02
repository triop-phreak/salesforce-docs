---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0424e4d06a8c0bdee6bd19585baff7d920f7ae178e7a01cecffd9b1dd0253501
title: Sender Profile Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_senderProfileFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_senderProfileFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b68683eb681b8146208fb8db9db8ac064e70a81c4cbaec81c9ac46360a667f27
products:
  - Marketing Cloud Engagement
---
# Sender Profile Functions

These functions allow you to access and control sender profiles within your Marketing Cloud Engagement account. These functions work only with landing pages and can’t function in email messages at send time.

## Load

In your server-side JavaScript code, first load the core library using this syntax:

```
Platform.Load("core","1");
```

Use this sample code as a model to construct your own server-side JavaScript code.

## Initialization

To interact with a sender profile via server-side JavaScript, you must first initialize the object. The code below initializes a sender profile with the external key of 'mySenderProfile'.

```
var myProfile = SenderProfile.Init('mySenderProfile');
```

Once you initialize the sender profile, you can use the applicable functions.
