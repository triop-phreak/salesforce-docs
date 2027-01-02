---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 881c30ac84b7cbea38c171eaa0a6a57052dbcf781bd3a2be31da53f0ed303d6d
title: Build Your Own In-App Notification Feature
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-in-app-tray.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-in-app-tray.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be9efc00231ac4ee6c75a8b4991b842a536e6cac276b9bf4f80a5ecc3638723c
products:
  - Mobile App
---

# Build Your Own In-App Notification Feature

If you use the Salesforce mobile app, you’re familiar with the Salesforce Bell. The Bell provides an in-app notification tray that lists the current user’s most recent notifications. With Salesforce Notification APIs, you can design and build your own tray.

Queries calculate results from stored Notification Builder notifications. Salesforce provides REST APIs for the following Notification queries.

**Notification:** Get a specific notification for the context user.

**Notifications:** Get notifications for the context user.

**Notifications Status:** Get the “read” and “seen” properties a range of notifications.

**Notification Update:** Update the “read” and “seen” properties of a specific notification.

**Notifications Update:** Update the “read” and “seen” properties of a range of notifications.

For example, using these APIs, an app can

- Display a list of notifications (Notifications)
- When the customer taps a list entry, display the details of a single notification (Notification)
- Set the state of a widget that indicates whether a notification has been read or seen (Notification)
- Report how many notifications the customer hasn’t read or seen (Notifications Status)
- Update the “read” or “seen” properties on one or more notifications after the customer visits your tray (Notification Update, Notifications Update)

## Custom In-App Notification Tray Template App

If you’re looking for a head start in Swift, Mobile SDK provides an example of a custom notifications tray in the [MobileSyncExplorerSwift](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/master/MobileSyncExplorerSwift) template app. You can create your own app based on this template with the `forceios createwithtemplate` CLI command:

1.  Install the latest forceios version from node.js:

    ```nolang
    [sudo] npm install -g forceios
    ```

2.  Call the forceios `createWithTemplate` command:

    ```nolang
    forceios createWithTemplate
    ```

3.  At the first prompt, enter `MobileSyncExplorerSwift`:

    ```nolang
    forceios createWithTemplate
    Enter URI of repo containing template application or a Mobile SDK template name:
        MobileSyncExplorerSwift
    ```

4.  In the remaining prompts, enter your company and project information. If your information is accepted, forceios creates a project with a notifications tray that you can customize.
5.  If you’re updating an older Mobile SDK project, copy your app-specific resources from your old project into the new project.

See the Reference section for more information on Notification APIs.

## Mobile SDK iOS Wrappers for Notification APIs

On iOS, Mobile SDK defines convenience methods for Notification APIs in the following classes:

**Swift**

```nolang
RestClient
```

**Objective-C**

```nolang
SFRestApi
```

The following methods are currently available for native apps only.

## Notification

Get a notification.

**Delegate Method**

**Swift**

```nolang
RestClient.shared.request(forNotification:apiVersion:)
```

**Objective-C**

```nolang
- (SFRestRequest *)requestForNotification:(NSString *)notificationId apiVersion:(NSString *)apiVersion;

```

**Block Method**

Not available.

## Notifications Status

Get the status of a range of notifications, including unread and unseen count.

**Delegate Method**

**Swift**

```nolang
RestClient.shared.request(forNotificationsStatus:)
```

**Objective-C**

```nolang
- (SFRestRequest *)requestForNotificationsStatus:(NSString *)apiVersion;
```

**Block Method**

Not available.

## Notifications

Get the given number (maximum 20) of archived Notification Builder notifications based on the given “before” or “after” date. In Mobile SDK, use the Swift `FetchNotificationsRequestBuilder` object or the Objective-C `SFSDKFetchNotificationsRequestBuilder` to create GET requests for notifications.

**Delegate Method**

**Swift**

```nolang
let builder = FetchNotificationsRequestBuilder.init()
builder.setSize(10)
builder.setBefore(Date.init())
let request = builder.buildFetchNotificationsRequest(SFRestDefaultAPIVersion)
```

**Objective-C**

```nolang
SFSDKFetchNotificationsRequestBuilder *builder =
    [[SFSDKFetchNotificationsRequestBuilder alloc] init];
[builder setBefore: [NSDate date]];
[builder setSize:10];
SFRestRequest *fetchRequest =
    [builder buildFetchNotificationsRequest:kSFRestDefaultAPIVersion];
```

**Block Method**

Not available.

## Notifications Update

Update the “read” and “seen” statuses of a given set of Notification Builder notifications. In Mobile SDK, use the Swift `UpdateNotificationsRequestBuilder` object or the Objective-C `SFSDKUpdateNotificationsRequestBuilder` object to create update requests.

To update a single notification, set the `notificationId` property. To update a range of notifications, set either the `notificationIds` or the `before` property. These properties—`notificationId`, `notificationIds`, and `before`—are mutually exclusive.

**Delegate Method**

**Swift**

```nolang
let builder = UpdateNotificationsRequestBuilder.init()
builder.setBefore(Date.init())
builder.setRead(true)
builder.setSeen(true)
let request = builder.buildUpdateNotificationsRequest(SFRestDefaultAPIVersion)
```

**Objective-C**

```nolang
SFSDKUpdateNotificationsRequestBuilder *builder =
    [[SFSDKUpdateNotificationsRequestBuilder alloc] init];
[builder setRead:true];
[builder setSeen:true];
[builder setBefore: [NSDate date]];
SFRestRequest *updateRequest = [builder buildUpdateNotificationsRequest:kSFRestDefaultAPIVersion];
```

**Block Method**

Not available.

## Mobile SDK Android Wrappers for Notification APIs

On Android, the `RestRequest` class defines the following convenience wrappers for Notification APIs.

## Notification

Get a notification.

```java
public static RestRequest getRequestForNotification(String apiVersion,
    String notificationId)
```

## Notification Update

Update the “read” and “seen” statuses of a given Notification Builder notification.

```java
public static RestRequest getRequestForNotificationUpdate(String apiVersion,
    String notificationId, Boolean read, Boolean seen)
```

## Notifications

Get the given number (maximum 20) of archived Notification Builder notifications based on the given “before” or “after” date.

```java
public static RestRequest getRequestForNotifications(String apiVersion,
    Integer size, Date before, Date after)
```

## Notifications Status

Get the status of a range of notifications, including unread and unseen count.

```java
public static RestRequest getRequestForNotificationsStatus(String apiVersion)
```

## Notifications Update

Update the “read” and “seen” statuses of a given set of Notification Builder notifications.

```java
* public static RestRequest getRequestForNotificationsUpdate(String apiVersion,
    List<String> notificationIds, Date before, Boolean read, Boolean seen)
```
