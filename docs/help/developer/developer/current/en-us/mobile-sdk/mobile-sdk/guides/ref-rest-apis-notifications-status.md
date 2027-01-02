---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baea7dc7b0c5434742c79a24e684b5360d21867b8f9e0313c47daacc8a57c9ca
title: Notifications Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-notifications-status.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-notifications-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca1891130977eafd3fc7e96164afcaf67c1f36e8cadfae509604d1492517b2fa
products:
  - Mobile App
---
# Notifications Status

Get the status of the current user’s notifications, including unread and unseen count.

## Parameters

- API version (string)

## iOS

- Swift

  - : For the default `forNotificationsStatus` parameter, pass the API version string.

    ```swift
    RestClient.shared.request(forNotificationsStatus:)
    ```

- Objective-C

  - :
    ```nolang
    #import <SalesforceSDKCore/SFRestAPI+Notifications.h>
    ...
    - (SFRestRequest *)requestForNotificationsStatus:(NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForNotificationsStatus(apiVersion: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForNotificationsStatus(String apiVersion)
    ```

## See Also

- [“Notifications Status” in _Connect REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_notifications_status.htm)
