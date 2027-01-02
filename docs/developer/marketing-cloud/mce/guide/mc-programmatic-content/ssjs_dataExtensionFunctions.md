---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3ce40cd99578ffc66df0f4853ed59cc9d1107f04fff510cb8a6babee5e72837
title: Data Extension Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28030fff5d50a5c92de2d19c77799288f500f4582ec046ee5c1b6f73f9a02f1e
products:
  - Marketing Cloud Engagement
---
# Data Extension Functions

These functions allow access to the fields and rows contained within a data extension via server-side JavaScript.

## Load

In your server-side JavaScript code, load the core library using this syntax:

```
Platform.Load("core","1");
```

Use this sample code as a model to construct your own server-side JavaScript code.

## Enterprise and Enterprise 2.0 Account

These functions do not support the use of enterprise-level data extensions.

## Initialization

To interact with a data extension via server-side JavaScript, you must first initialize the object. This code initializes a data extension with the external key of birthdayDE.

```
var birthdayDE = DataExtension.Init("birthdayDE");
```

Once you initialize a data extension, you can use the Fields and Rows sub-objects in your server-side JavaScript code.
