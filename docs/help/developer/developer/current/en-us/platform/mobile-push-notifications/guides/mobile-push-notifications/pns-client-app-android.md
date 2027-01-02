---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 969a9bf12d45006a1f5e0320997ad83e7d4e9a719ade06a563c2d588474ecce6
title: Enable Push Notifications in a Salesforce Mobile SDK Android App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-client-app-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23a7153ba55d0cecb51a8df2bdd559c0e6e295e8042ea58ecfefab384daeb5e2
products:
  - Mobile App
---

# Enable Push Notifications in a Salesforce Mobile SDK Android App

1.  Add an entry for `androidPushNotificationClientId`.


    1.  In res/values/bootconfig.xml (for native apps):

        ```nolang
        <string name="androidPushNotificationClientId">1234567890</string>
        ```

    2.  In assets/www/bootconfig.json (for hybrid apps):

        ```nolang
        "androidPushNotificationClientId": "1234567890"
        ```

    This example value represents the project number of the Google project that is authorized to send push notifications to Android devices.

    **note:** Behind the scenes, Mobile SDK automatically reads this value and uses it to register the device against the Salesforce external client app. Each time the user re-opens the app, Mobile SDK automatically renews the registration. This validation allows Salesforce to send notifications to the external client app.

    A device becomes unregistered if:

    -   The app goes unused for an extended period of time

        OR

    -   The user logs out of the app

2.  Create a class in your app that implements `PushNotificationInterface`. `PushNotificationInterface` is a Mobile SDK Android interface for handling push notifications. `PushNotificationInterface` has a single method, `onPushMessageReceived(Bundle message)`.

    ```nolang
    public interface PushNotificationInterface {
        public void onPushMessageReceived(Bundle message);
    }
    ```

    In this method you implement your custom functionality for displaying, or otherwise disposing of, push notifications.

3.  In the `onCreate()` method of your `Application` subclass, call the `SalesforceSDKManager.setPushNotificationReceiver()` method, passing in your implementation of `PushNotificationInterface`. Call this method immediately after the `SalesforceSDKManager.initNative()` call.

    ```nolang
    @Override
    public void onCreate() {
        super.onCreate();
        SalesforceSDKManager.initNative(getApplicationContext(),
            new KeyImpl(), MainActivity.class);
        SalesforceSDKManager.getInstance().
            setPushNotificationReceiver(myPushNotificationInterface);
    	}

    ```
