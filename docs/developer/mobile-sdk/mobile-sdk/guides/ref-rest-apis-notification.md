---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 942aa790a39181b54ffd44158a6bc9f20762d8bf5125e41b6fcbeb5ba662944c
title: Notification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fb160e9057df060ad3d25c4e75cf1758c3c5dce139ed9b3b53d60341dbb778c
products:
  - Mobile App
---
# Notification

Fetches a single notification by its notification ID.

## Parameters

- API version (string)
- Notification ID (string)

## iOS

- Swift

  - :
    ```swift
    RestClient.shared.request(forNotification:apiVersion:)
    ```

- Objective-C

  - :

    ```nolang
    #import <SalesforceSDKCore/SFRestAPI+Notifications.h>
    ...
    - (SFRestRequest *)requestForNotification:(NSString *)notificationId apiVersion:(NSString *)apiVersion;
    ```

## Android

- Kotlin

  - :
    ```kotlin
    fun getRequestForNotification(apiVersion: String?, notificationId: String?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForNotification(String apiVersion, String notificationId)
    ```

## See Also

- [“Notification” in _Connect REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resource_notifications_specific.htm)
