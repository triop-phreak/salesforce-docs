---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a1aff8f5b47c01ba1ab15b709289248ec2c8c88b78a048464adb1326121e2c2
title: Enable Push Notifications in a Salesforce Mobile SDK Hybrid App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-client-app-hybrid.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-hybrid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8473c55c721509faf97d23d53cf09bf4d71776418674e1db407145de2d0ad7aa
products:
  - Mobile App
---

# Enable Push Notifications in a Salesforce Mobile SDK Hybrid App

1.  (Android only) If your target platform is Android:


    1.  Add an entry for `androidPushNotificationClientId`. In assets/www/bootconfig.json:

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
