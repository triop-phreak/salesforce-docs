---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f344d8446160c4bbbbcceb5f208479674913c0667a8b08805bfed6345a5c7a8
title: Defer Login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-deferred-login.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-deferred-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8faddb8de888a1022cbaea0c82b3d71d2e541e463208b74bcd431f041345504d
products:
  - Mobile App
---
# Defer Login

Mobile SDK hybrid apps always present a Salesforce login screen at startup. Sometimes, however, these apps can benefit from deferring authentication until some later point.With a little configuration, you can defer login to any logical place in your app.

Deferred login implementation with `force.js` is a two-step process:

1.  Configure the project to skip authentication at startup.
2.  In your JavaScript code, call the `force.init()` function, followed by the `force.login()` function, at the point where you plan to initiate authentication.

## Step 1: Configure the Project to Skip Authentication

1.  In your platform-specific project, open the `www/bootconfig.json` file.
2.  Set the `shouldAuthenticate` property to “false”.

## Step 2: Initiate Authentication in JavaScript

To initiate the authentication process, call the `force.js` `login()` functions at the point of deferred login. The `force.init()` method is usually necessary only for testing or other non-production scenarios.



```javascript
/* Do login */
force.login(
  function () {
    console.log("Auth succeeded");
    // Call your app’s entry point
    // ...
  },
  function (error) {
    console.log("Auth failed: " + error);
  },
);
```

The `force.login()` function takes two arguments: a success callback function and a failure callback function. If authentication fails, your failure callback is invoked. If authentication succeeds, the `force` object caches the access token in its `oauth.access_token` configuration property and invokes your success callback.


