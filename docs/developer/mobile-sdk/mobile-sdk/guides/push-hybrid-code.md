---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4cb55577343c5385f2f4abd2ee5e74228493e4f6fec6db69c55bb224004e536
title: Code Modifications (Hybrid)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-hybrid-code.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-hybrid-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b3917ab19e36b20d0e7901557763b2c43ab429d0faa58a66cfffa5b3254704
products:
  - Mobile App
---
# Code Modifications (Hybrid)

1.  (Android only) If your target platform is Android:

- For Mobile SDK 12.0 and later, [Add a Firebase Configuration File](https://firebase.google.com/docs/android/setup#add-config-file) as described in the Google Firebase docs. 
- For Mobile SDK 11.1 and prior, add an entry for `androidPushNotificationClientId`.In `assets/www/bootconfig.json`:

    ```nolang
   "androidPushNotificationClientId": "33333344444"
```

    This value is the project number of the Google project that is authorized to send push notifications to an Android device.


2.  In your callback for `cordova.require("com.salesforce.plugin.oauth").getAuthCredentials()`, add the following code:

    ```nolang
    cordova.require("com.salesforce.util.push").registerPushNotificationHandler(
        function(message) {
            // add code to handle notifications
        },
        function(error) {
            // add code to handle errors
        }
    );
    ```

## Example

This code demonstrates how you might handle messages. The server delivers the payload in `message["payload"]`.

```nolang
function(message) {
    var payload = message["payload"];
    if (message["foreground"]) {
        // Notification is received while the app is in
        // the foreground
        // Do something appropriate with payload
    }
    if (!message["foreground"]) {
        // Notification was received while the app was in
        // the background, and the notification was clicked,
        // bringing the app to the foreground
        // Do something appropriate with payload
    }
}
```
