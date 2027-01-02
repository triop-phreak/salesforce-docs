---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adbf679ede2f968d8199ba396be8a02fad1f79f78850bb3fee6340fa588a6bf0
title: Notification Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ref-rest-apis-notification-update.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ref-rest-apis-notification-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d88f28cfc43b51921273e52374a83da339fe9d0fce2e70b00edd57c5a21d4cd
products:
  - Mobile App
---
# Notification Update

Updates the “read” (if non-null) and “seen” (if non-null) statuses of the notification with the given ID.

## iOS

In iOS, use the Swift `UpdateNotificationsRequestBuilder` object or the Objective-C `SFSDKUpdateNotificationsRequestBuilder` object to create update requests.

Pass the notification’s ID to the `notificationId` property

- Swift

  - : 

    ```nolang
    let builder = UpdateNotificationsRequestBuilder.init()
    builder.setNotificationId("<SOME_ID>")
    builder.setBefore(Date.init())
    builder.setRead(true)
    builder.setSeen(true)
    let request = builder.buildUpdateNotificationsRequest(SFRestDefaultAPIVersion)
    ```

- Objective-C

  - : 

    ```nolang
    #import <SalesforceSDKCore/SFRestAPI+Notifications.h>
    ...

    SFSDKUpdateNotificationsRequestBuilder *builder =
        [[SFSDKUpdateNotificationsRequestBuilder alloc] init];
    [builder setNotificationId:"<SOME_ID>"]
    [builder setRead:true];
    [builder setSeen:true];
    [builder setBefore: [NSDate date]];
    SFRestRequest *updateRequest = [builder buildUpdateNotificationsRequest:kSFRestDefaultAPIVersion];
    ```

## Android

**Parameters**

- `apiVersion` (String)
- `notificationId` (String)
- `read` (Boolean)
- `seen` (Boolean)

- Kotlin

  - :
    ```kotlin
    fun getRequestForNotificationUpdate(apiVersion: String?, notificationId: String?,
        read: Boolean?, seen: Boolean?): RestRequest
    ```

- Java

  - :
    ```java
    public static RestRequest getRequestForNotificationUpdate(String apiVersion,
        String notificationId, Boolean read, Boolean seen)
    ```

## See Also

- [“Notification” in _Connect REST API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resource_notifications_specific.htm)
