---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb4f550f2968ad24c7f8296e7727d2d6dbd55c9c590a5d0c82cf6df02c092439
title: AccountSwitcherActivity Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-android-acctswitcher.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-android-acctswitcher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a34d67482e1c74b05d23b2ec69ff4dd5efdac238d95150355e42412c3fcbc0a3
products:
  - Mobile App
---
# AccountSwitcherActivity Class

Use or extend the `AccountSwitcherActivity` class to display the user switching interface.

The `AccountSwitcherActivity` class provides the screen that handles multi-user logins. It displays a list of existing user accounts and lets the user switch between existing accounts or sign into a new account. To enable multi-user logins, launch the activity from somewhere in your app using the following code:

```java
final Intent i = new Intent(this, SalesforceSDKManager.getInstance().
    getAccountSwitcherActivityClass());
i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
this.startActivity(i);

```

For instance, you might launch this activity from a “Switch User” button in your user interface. See `SampleApps/RestExplorer` for an example.

If you like, you can customize and stylize `AccountSwitcherActivity` through XML.

For more control, you can extend `AccountSwitcherActivity` and replace it with your own custom sub-class. To replace the default class, call `SalesforceSDKManager.setAccountSwitcherActivityClass()`. Pass in a reference to the class file of your replacement activity class, such as `AccountSwitcherActivity.class`.
