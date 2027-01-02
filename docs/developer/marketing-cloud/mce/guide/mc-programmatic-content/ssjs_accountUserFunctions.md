---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16d5e5dca9c49b59a0a575fcf637e923339937bf0edd0670a7f326fd17148adf
title: UserFunctions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_accountUserFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_accountUserFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 946909199332eec624269a7bbbb80e3b7009bd4134744812dd75288d27cf05de
products:
  - Marketing Cloud Engagement
---
# UserFunctions

Use AccountUser Server-side JavaScript functions to access and modify users authorized to work in your account.

## Load

In your server-side JavaScript code, first load the core library using the syntax below:

```
Platform.Load("core", "1");
```

## Initialization

To interact with an AccountUser via server-side JavaScript, you must first initialize the object. This code initializes an account user with the external key of myAccountUser and the client ID belonging to the AccountUser with the rights to manipulate other users:

```
var targetUserKey = 'myAccountUser';
var myClientID = 123456789;

var acctUser = AccountUser.Init(targetUserKey, myClientID);
```
