---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9203b52c722f87d66f7302850906d0e80160c14c876b916157422689bc5bb7f
title: Implement Actionable Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-actionable-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-actionable-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2bc86b192d44669b96b05283371c328c1008e8f7d6daaf4dc3d8c9599718c61
products:
  - Mobile App
---
# Implement Actionable Notifications

Mobile SDK apps can use the Salesforce Notifications API to implement actionable notifications: push notifications that include interactive action buttons the user can tap directly from the notification tray, without opening the app.

## Prerequisites

- Configure push notifications for your app. See [Push Notifications and Mobile SDK](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-intro.md).
- Use a Salesforce org with Notification Builder enabled. See the [Mobile Notifications Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/pns_overview.htm).
- Use API version v64.0 or later.

## Retrieve Notification Types

Before displaying actionable notifications, retrieve the notification types defined for your org. Each notification type describes the notification’s appearance and its list of available actions.

The Notifications API endpoint is `GET /{apiVersion}/connect/notifications/types`.

### iOS

Use `PushNotificationManager` to fetch and cache notification types.

```swift
import SalesforceSDKCore

Task {
    do {
        try await PushNotificationManager.sharedInstance().fetchAndStoreNotificationTypes()
        print("Notification types fetched and cached")
    } catch {
        print("Failed to fetch notification types: \(error)")
    }
}
```

The `fetchAndStoreNotificationTypes()` method:

- Fetches notification types from the Notifications API.
- Caches them to disk for offline use.
- Automatically registers the notification categories with iOS through `UNUserNotificationCenter`.

For custom handling, use the low-level API instead.

```swift
import SalesforceSDKCore

let request = RestClient.shared.request(forNotificationTypesWithVersion: RestClient.shared.apiVersion)
do {
    let response = try await RestClient.shared.send(request: request)
    let types = try response.asDecodable(type: [NotificationType].self)
    // Process types manually.
} catch {
    print("Failed to fetch: \(error)")
}
```

### Android

Use `SalesforceSDKManager` to fetch notification types.

```kotlin
import com.salesforce.androidsdk.app.SalesforceSDKManager
import com.salesforce.androidsdk.rest.NotificationsApiClient

val sdkManager = SalesforceSDKManager.getInstance()
val restClient = sdkManager.clientManager.peekRestClient(sdkManager.userAccountManager.currentUser)
val apiClient = NotificationsApiClient(restClient)

try {
    val notificationTypes = apiClient.fetchNotificationsTypes()
    notificationTypes?.notificationTypes?.forEach { type ->
        Log.d(TAG, "Type: ${type.label}, API Name: ${type.apiName}")
    }
} catch (e: Exception) {
    Log.e(TAG, "Failed to fetch notification types", e)
}
```

**Register Android notification channels**

After fetching notification types, register them as Android notification channels. Typically, call this from your `Application.onCreate()` method, after Mobile SDK initialization.

```kotlin
import com.salesforce.androidsdk.push.PushService

val notificationTypes = apiClient.fetchNotificationsTypes()
if (notificationTypes != null) {
    PushService.registerNotificationChannels(notificationTypes)
}
```

This code creates a notification channel for each type and groups the channels under “Salesforce Notifications”.

See also: [Notifications Resources](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/connect_resources_notifications_resources.htm).

## Register Notification Actions with the OS

Register the notification categories (iOS) or channels with action buttons (Android) using the action data that you retrieved.

### iOS

Mobile SDK automatically registers notification categories when you call `fetchAndStoreNotificationTypes()`. Behind the scenes, it uses `NotificationCategoryFactory` to convert notification types into `UNNotificationCategory` and `UNNotificationAction` objects.

#### Automatic Registration (Recommended)

```swift
// Called once at app launch or when notification types change.
try await PushNotificationManager.sharedInstance().fetchAndStoreNotificationTypes()
// Categories are now registered with UNUserNotificationCenter.
```

#### Manual Registration for Custom Filtering

If you want to filter which notification types are registered—for example, only certain types for certain users—set a filter on `UserAccountManager`.

```swift
import SalesforceSDKCore

UserAccountManager.shared.filterSupportedNotificationTypes = { types in
    // Return only the types that you want to support in this app.
    return types.filter { $0.apiName.hasPrefix("MyApp_") }
}

// Then fetch as normal.
try await PushNotificationManager.sharedInstance().fetchAndStoreNotificationTypes()
```

#### Low-level Category Registration

For reference, here’s how Mobile SDK registers categories with iOS under the hood.

```swift
import UserNotifications

let approveAction = UNNotificationAction(
    identifier: "APPROVE_ACTION",
    title: "Approve",
    options: [.authenticationRequired]
)
let rejectAction = UNNotificationAction(
    identifier: "REJECT_ACTION",
    title: "Reject",
    options: [.destructive]
)
let category = UNNotificationCategory(
    identifier: "APPROVAL_REQUEST",
    actions: [approveAction, rejectAction],
    intentIdentifiers: []
)
UNUserNotificationCenter.current().setNotificationCategories([category])
```

### Android

Mobile SDK automatically registers a notification channel for each notification type after push registration succeeds. When you build a notification, use the notification type’s `type` value as the channel ID. Add action buttons dynamically when you build the notification in your `PushNotificationReceiver` or `PushNotificationsAdapter`.

```kotlin
import android.app.PendingIntent.FLAG_IMMUTABLE
import android.app.PendingIntent.getBroadcast
import android.content.Intent
import android.os.Bundle
import androidx.core.app.NotificationCompat
import com.salesforce.androidsdk.R.drawable.sf__salesforce_logo
import java.util.UUID.randomUUID

// The channel ID is the Salesforce notification type's `type` value. The SDK
// registers a channel per notification type automatically after push
// registration succeeds, so reuse that ID here.
NotificationCompat.Builder(context, actionableNotificationsType.type ?: return).apply {
    setContentTitle(alertTitle)
    setContentText(alert)
    setSmallIcon(sf__salesforce_logo)
    // Add action buttons from the action group that matches the notification's group.
    actionableNotificationsType.actionGroups
        ?.firstOrNull { it.name == actionableNotificationContent.act?.group }
        ?.actions?.forEach { action ->
            val intent = Intent(BROADCAST_INTENT_ACTION_INVOKE_SALESFORCE_NOTIFICATION_ACTION).apply {
                // A unique identifier keeps each action's PendingIntent distinct;
                // extras alone are NOT part of PendingIntent equality.
                identifier = randomUUID().toString()
                putExtras(Bundle().apply {
                    putString(NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ID, actionableNotificationContent.nid)
                    putString(NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ACTION_KEY, action.actionKey)
                })
            }
            addAction(
                sf__salesforce_logo,
                action.label ?: return@forEach,
                getBroadcast(context, 0, intent, FLAG_IMMUTABLE)
            )
        }
}.build()
```

The Mobile SDK template app includes a full example in `PushNotificationsAdapter.kt`.

## Handle User Actions

When the user taps a notification action, handle it in your app delegate (iOS) or broadcast receiver (Android).

### iOS

Implement `UNUserNotificationCenterDelegate` in your `AppDelegate`.

```swift
import UserNotifications
import SalesforceSDKCore

extension AppDelegate: UNUserNotificationCenterDelegate {

    func userNotificationCenter(_ center: UNUserNotificationCenter,
                                willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound, .badge])
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter,
                                didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        let actionIdentifier = response.actionIdentifier
        let userInfo = response.notification.request.content.userInfo

        // Extract the notification ID from the payload.
        let sfdc = userInfo["sfdc"] as? [String: Any]
        guard actionIdentifier != UNNotificationDefaultActionIdentifier,
              actionIdentifier != UNNotificationDismissActionIdentifier,
              let nid = sfdc?["nid"] as? String else {
            completionHandler()
            return
        }

        // Invoke the server-side action.
        Task {
            do {
                let result = try await PushNotificationManager.sharedInstance().invokeServerNotificationAction(
                    notificationId: nid,
                    actionIdentifier: actionIdentifier
                )
                print("Action invoked: \(result.message)")
            } catch {
                print("Failed to invoke notification action: \(error)")
            }
            completionHandler()
        }
    }
}
```

Set the delegate in `application(_:didFinishLaunchingWithOptions:)`.

```swift
UNUserNotificationCenter.current().delegate = self
```

### Android

Register a `BroadcastReceiver` to handle notification actions.

```kotlin
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log
import com.salesforce.androidnativekotlintemplate.PushNotificationsAdapter.Companion.NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ACTION_KEY
import com.salesforce.androidnativekotlintemplate.PushNotificationsAdapter.Companion.NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ID
import com.salesforce.androidsdk.app.SalesforceSDKManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers.Default
import kotlinx.coroutines.launch

class InvokeNotificationActionBroadcastIntentReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        // invokeServerNotificationAction is a blocking network call (sendSync),
        // so run it off the main thread rather than in onReceive directly.
        CoroutineScope(Default).launch {
            try {
                val notificationId = intent.extras?.getString(
                    NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ID
                ) ?: return@launch
                val actionKey = intent.extras?.getString(
                    NOTIFICATION_EXTRAS_KEY_SALESFORCE_ACTIONABLE_NOTIFICATION_ACTION_KEY
                ) ?: return@launch
                val response = SalesforceSDKManager.getInstance().invokeServerNotificationAction(
                    notificationId = notificationId,
                    actionKey = actionKey
                )
                response?.message?.let {
                    Log.i(TAG, "Action invoked: $it")
                }
            } catch (e: Exception) {
                Log.e(TAG, "Failed to invoke notification action", e)
            }
        }
    }

    companion object {
        private const val TAG = "InvokeNotificationAction"
    }
}
```

Register the receiver in your `Application.onCreate()`.

```kotlin
import androidx.core.content.ContextCompat
import android.content.IntentFilter
import com.salesforce.androidnativekotlintemplate.MainApplication.Companion.BROADCAST_INTENT_ACTION_INVOKE_SALESFORCE_NOTIFICATION_ACTION

ContextCompat.registerReceiver(
    this, // Application context.
    InvokeNotificationActionBroadcastIntentReceiver(),
    IntentFilter(BROADCAST_INTENT_ACTION_INVOKE_SALESFORCE_NOTIFICATION_ACTION),
    ContextCompat.RECEIVER_NOT_EXPORTED
)
```

## Invoke Server-Side Notification Actions

The Notifications API endpoint is `POST /{apiVersion}/connect/notifications/{notificationId}/actions/{actionKey}`.

### iOS

Use `PushNotificationManager.invokeServerNotificationAction()`.

```swift
import SalesforceSDKCore

Task {
    do {
        let result = try await PushNotificationManager.sharedInstance().invokeServerNotificationAction(
            notificationId: "0DtRM000000001234",
            actionIdentifier: "approve"
        )
        print("Server response: \(result.message)")
    } catch {
        print("Failed to invoke action: \(error)")
    }
}
```

For multi-user apps, use a custom `RestClient`.

```swift
let result = try await PushNotificationManager.sharedInstance().invokeServerNotificationAction(
    client: customRestClient,
    notificationId: notificationId,
    actionIdentifier: actionIdentifier
)
```

### Android

Use `SalesforceSDKManager.invokeServerNotificationAction()`.

```kotlin
import com.salesforce.androidsdk.app.SalesforceSDKManager

val response = SalesforceSDKManager.getInstance().invokeServerNotificationAction(
    notificationId = "0DtRM000000001234",
    actionKey = "approve"
)

response?.message?.let {
    Log.i(TAG, "Server response: $it")
}
```

For multi-user apps, use a custom `RestClient`.

```kotlin
import com.salesforce.androidsdk.rest.NotificationsApiClient

val user = sdkManager.userAccountManager.currentUser
val customRestClient = sdkManager.clientManager.peekRestClient(user)
val apiClient = NotificationsApiClient(customRestClient)
val response = apiClient.submitNotificationAction(
    notificationId = notificationId,
    actionKey = actionKey
)
```

## Implement Client-Side Actions

Client-side actions run entirely in the app and don’t require a server call. Implement them in the standard platform notification delegate methods.

### iOS

Check the action identifier in `userNotificationCenter(_:didReceive:withCompletionHandler:)` and handle client-side actions before calling the server API.

```swift
func userNotificationCenter(_ center: UNUserNotificationCenter,
                            didReceive response: UNNotificationResponse,
                            withCompletionHandler completionHandler: @escaping () -> Void) {
    let actionIdentifier = response.actionIdentifier

    // Handle client-side actions.
    if actionIdentifier == "dismiss_local" {
        print("User dismissed the notification locally")
        completionHandler()
        return
    }

    // For server-side actions, invoke the API. See "Invoke Server-Side Notification Actions".
}
```

### Android

In your `BroadcastReceiver`, check the action type and handle client-side actions.

```kotlin
override fun onReceive(context: Context, intent: Intent) {
    val actionKey = intent.extras?.getString("actionKey") ?: return

    // Check if this is a client-side action.
    if (actionKey == "dismiss_local") {
        Log.i(TAG, "User dismissed the notification locally")
        return
    }

    // For server-side actions, invoke the API. See "Invoke Server-Side Notification Actions".
    CoroutineScope(Default).launch {
        // ...
    }
}
```

## Data Models

These models represent the notification types and actions that the Notifications API returns.

### iOS

```swift
public class NotificationType: NSObject, Codable {
    public let type: String
    public let apiName: String
    public let label: String
    public let actionGroups: [ActionGroup]?
}

public class ActionGroup: NSObject, Codable {
    public let name: String
    public let actions: [Action]
}

public class Action: NSObject, Codable {
    public let name: String
    public let identifier: String  // Maps from the JSON key "actionKey".
    public let label: String
    public let type: String  // "NotificationApiAction" or "ClientAction".
}

public class ActionResultRepresentation: NSObject, Codable {
    public let message: String
}
```

### Android

```kotlin
@Serializable
data class NotificationsTypesResponseBody(
    val notificationTypes: Array<NotificationType>? = null
) {
    @Serializable
    data class NotificationType(
        val actionGroups: Array<ActionGroup>? = null,
        val apiName: String? = null,
        val label: String? = null,
        val type: String? = null
    ) {
        @Serializable
        data class ActionGroup(
            val name: String? = null,
            val actions: Array<Action>? = null
        ) {
            @Serializable
            data class Action(
                val actionKey: String? = null,
                val label: String? = null,
                val name: String? = null,
                val type: String? = null
            )
        }
    }
}

@Serializable
data class NotificationsActionsResponseBody(
    val message: String? = null
)
```

## Sample Apps

Mobile SDK 14.0 includes complete sample apps that demonstrate actionable notifications end to end.

- **Android**: Android Native Kotlin Template, including `PushNotificationsAdapter.kt`, `InvokeNotificationActionBroadcastIntentReceiver`, and notification channel registration.
- **iOS**: iOS Native Swift Encrypted Notification Template, a SwiftUI app with `AppDelegate` implementing `UNUserNotificationCenterDelegate` and server action invocation.

## See Also

- [Push Notifications and Mobile SDK](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-intro.md)
- [Using Push Notifications in Android](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using-android.md)
- [Using Push Notifications in iOS](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using-ios.md)
- [Notifications Resources](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/connect_resources_notifications_resources.htm)
- [Mobile Notifications Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.pushImplGuide.meta/pushImplGuide/pns_overview.htm)
