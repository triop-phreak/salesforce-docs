---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b87beb1020b9a618fb1f31c0a8bf2552241d88f291252cf893708f489b1a76bb
title: Subscriber Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_subscriberFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_subscriberFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590e0f54caa314dd161cb4701a4400ed7e1108e4898c4db1fcb83539af17f944
products:
  - Marketing Cloud Engagement
---
# Subscriber Functions

The Subscriber Server-side JavaScript functions allow you to create, update, and unsubscribe subscribers as well as retrieve information about those subscribers.

## Load

In your server-side JavaScript code, first load the core library using this syntax:

```
Platform.Load("core", "1");
```

## Initialization

To interact with a subscriber via server-side JavaScript, you must first initialize the object. This code initializes a subscriber with the subscriber key of mySubscriber.

```
var sub = Subscriber.Init('mySubscriber');
```
