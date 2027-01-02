---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 507e577a8c0eef1f00501ae268abf48c0caf3f16c5edc01cf7ba7e2e73ec42f8
title: Use Your Branded Login Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-branded-login.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-branded-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 770c729a6517f30915a68a9ba8fb069e94d89225b7b1a8b1c7a34647323a99cc
products:
  - Mobile App
---
# Use Your Branded Login Page

Starting with Mobile SDK 5.2, you can display a branded Experience Cloud site login page on your client app.

Typically, the authorization URL for a branded login page looks like this example:

```bash
https://MYDOMAINNAME.my.site.com/services/oauth2/authorize/<brand>?response_type=code&...</brand>
```

In this URL, `<brand>` is the branding parameter that you reuse in your app. Use these methods to set this value, where loginBrand is the branding parameter for your Experience Cloud site login page.

- Android

  - :

    ```java

      SalesforceSDKManager.getInstance().setLoginBrand(brandedLoginPath);

    ```

### iOS

- Swift

  - :

    ```swift
    SalesforceManager.shared.brandLoginIdentifier = loginBrand
    ```

- Objective-C

  - :

    ```objectivec

      [SalesforceSDKManager sharedManager].brandLoginPath = loginBrand;

    ```
