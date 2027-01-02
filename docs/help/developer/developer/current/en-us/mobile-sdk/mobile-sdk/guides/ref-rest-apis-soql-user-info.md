---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f707343b22dd60ab7a4204e71bcc354ff6ca57cdf70aad960d906c6d717fdf
title: User Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-soql-user-info.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-soql-user-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af6dc491a9c7f86d0679ecfc478e46eebafefa6d427a978044939d7e11b7bca3
products:
  - Mobile App
---
# User Info

Returns information associated with the current user.

## iOS

- Swift

  - :
    ```nolang
    RestClient.shared.requestForUserInfo()
    ```

- Objective-C

  - :
    ```nolang
    - (SFRestRequest *)requestForUserInfo;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    val requestForUserInfo: RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForUserInfo()
    ```

## See Also

- [“Query for User Information” in _Salesforce Help_](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_using_userinfo_endpoint.htm)
