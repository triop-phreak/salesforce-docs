---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b660b2cf342f8a10da24f832609e7c8745415f20340de6ab6eb8265e6f60605
title: Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60037578938a2ab5a299758068098e26459d2153befead0fd0b9e963bc7a6e08
products:
  - Marketing Cloud Engagement
---
# Functions

Use Account Server-side JavaScript functions to access and modify accounts within your Marketing Cloud Engagement account.

## Load

In your server-side JavaScript code, load the core library using the syntax below:

```
Platform.Load("core", "1");
```

## Initialization

To interact with an Account via server-side JavaScript, you must first initialize the object. This code initializes an account with the external key of 'myAccount'.

```
Account.Init("myAccount");
```

Once you initialize the Account object, you can use the other Account functions.
