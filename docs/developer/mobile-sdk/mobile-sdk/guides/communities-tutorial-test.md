---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea5993c6b48ce90f41f4822b778352bf75b29fe43af869b666311bdcc772f092
title: Test Your New Experience Cloud Site Login
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-tutorial-test.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-tutorial-test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f831143f95f84a0b1906102d10b2f90a663226896bbc8ad8fcfe95dede0aca21
products:
  - Mobile App
---
# Test Your New Experience Cloud Site Login

Test your Experience Cloud site setup by logging in to your Mobile SDK native or hybrid local app as your new contact.

To log in to your Experience Cloud site from your Mobile SDK app, configure your app to recognize your site login URL.

1.  For Android:

    1.  Open your Android project in Android Studio.

    2.  In the Project Explorer, go to the `res` folder and create a new (or select the existing) `xml` folder.

    3.  In the `xml` folder, create a text file. You can do this using either the **File** menu or the `CTRL-Click` (or `Right-Click`) menu.

    4.  In the new text file, add the following XML. Replace the server URL with your Experience Cloud site login URL:

        ```xml
        <?xml version="1.0" encoding="utf-8"?>
        <servers>
            <server name="Experience Cloud Site Login" url=
            "https://fineapps-dev-ed.my.site.com/fineapps">
        </servers>
        ```

    5.  Save the file as `servers.xml`.

2.  For iOS:

    1.  Start the app without logging in.
2.  In the login screen, tap the Settings, or ”gear,” icon ![Settings icon](https://developer.salesforce.com/docs/platform/media/gear-icon.png) in the top navigation bar.
3.  In the expanded menu, tap "Change Server."

    **note:** In Mobile SDK 13.0, we redesigned the Add Connection screen for better accessibility. The updated screen comes with new localizable strings. If your app supports localization, see our updated list of [Localizable.strings](https://github.com/forcedotcom/SalesforceMobileSDK-iOS/blob/dev/shared/resources/SalesforceSDKResources.bundle/en.lproj/Localizable.strings) and localize the latest additions.

4.  (Optional but recommended) To help identify this configuration in future visits, enter a label.
5.  Enter your custom login host’s URI. Be sure to omit the `https://` prefix. For example, here’s how you enter a typical Experience Cloud site URI:

    ```nolang
    MYDOMAINNAME.my.site.com/fineapps
    ```


    Alternatively, set the login screen through MDM if you’re using MDM for configuration.

3.  Start your app on your device, simulator, or emulator, and log in with username `jimparker@fineapps.com` and password `mobiletest1234`.

**note:** If your mobile app remains at the login screen for an extended time, you can get an “insufficient privileges” error upon login. In this case, close and reopen the app, and then log in immediately.
