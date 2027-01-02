---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe5f1accdcfc75cd71966b6bebe05e161090e5f27674d4b64a1e9a0f9b5747c
title: Class Evergage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/api-reference/evergage.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f24428160022b53e04f388dce643e608de13775c18e55067f7dbe6fe383460c7
products:
  - Salesforce Personalization
---
# Class Evergage

This class is primarily used to initialize, configure, and start Marketing Cloud Personalization.

```java
public abstract class Evergage
extends java.lang.Object
```

Tracking user interactions must ideally be done from an Activity using [`getScreenForActivity(Activity)`](#getscreenforactivity) rather than [`getGlobalContext()`](#getglobalcontext). For more information on the APIs involved, see [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md).

## Startup

1. Initialize Personalization via [`initialize(Application)`](#initialize) in your custom Application implementation, within `Application.onCreate()`.
2. Determine if the user is a returning known or authenticated user. If so, call [`setUserId(String)`](#setuserid) as soon as the authenticated user ID is known.
3. Determine whether your user has consented to the services. If yes, provide the app's Personalization configuration and start Personalization using [`start(ClientConfiguration)`](#startclientconfiguration). Ideally, perform this step as soon as the user's authenticated ID is known and before the user begins interacting with your app.
4. If your app needs a stable anonymous ID before making an outbound request, use [`start(ClientConfiguration, OnSdkReadyListener)`](#startclientconfiguration-onsdkreadylistener) and read [`getAnonymousId()`](#getanonymousid) from the callback.

```java
// In MyApplication.java:
import com.evergage.android.Evergage;

public class MyApplication extends Application {
@Override
    public void onCreate() {
        super.onCreate();

        // Initialize Evergage:
        Evergage.initialize(this);
        Evergage evergage = Evergage.getInstance();

        // Recommended to set the authenticated user's ID as soon as known:
        evergage.setUserId("theAuthenticatedUserId");

        // Start Evergage with your Evergage Configuration:
        evergage.start(new ClientConfiguration.Builder()
            .account("yourEvergageAccount")
            .dataset("yourEvergageDataset")
            .usePushNotifications(true)
            .build());

        // ... existing code from your app starts here
    }
}
```

## User Info

To add information about the user, see [`setUserId(String)`](#setuserid) and [`setUserAttribute(String, String)`](#setuserattribute). In the preceding examples, setting the `userId` provides Personalization with the user's authenticated ID. This method could also have been called later, if the user's ID wasn’t known at startup, and would then be sent with subsequent events. Likewise, if your users belong to an account, see [`setAccountId(String)`](#setaccountid) and [`setAccountAttribute(String, String)`](#setaccountattribute).

## Testing

To easily and codelessly manage test campaigns from the device in debug or debuggable builds, the app can be configured to use its Personalization-generated URL Scheme. For more information, see [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage-activity.md) and the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md) guide.

## Lifecycle

After [`start(ClientConfiguration)`](#startclientconfiguration) is called at app launch, the Personalization client tracks user activity, sends any applicable events to the Personalization server, and receives campaigns in response. Personalization monitors network availability, stores events if necessary, and reports such events when the network is available again.

After `start()` returns, the SDK loads persisted state (including the anonymous ID) from disk asynchronously. If your app needs to read [`getAnonymousId()`](#getanonymousid) before making an outbound request, use [`start(ClientConfiguration, OnSdkReadyListener)`](#startclientconfiguration-onsdkreadylistener) and wait for [`OnSdkReadyListener.onSdkReady()`](#onsdkreadylistener) on the main thread.

Once persisted state is loaded, the SDK fetches server configuration. Events become campaign-eligible only after this fetch completes. To check readiness, use [`isServerConfigLoaded()`](#isserverconfigloaded). To observe readiness on the main thread, use [`addOnServerConfigLoadedListener(OnServerConfigLoadedListener)`](#addonserverconfigloadedlistener).

## Tracking Screens

For information on tracking screens, see the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md) guide.

## Tracking Item Views and Activity

Personalization can track how the user views and interacts with articles, blogs and products which are collectively called items. Personalization understands the actions that are possible on these items (such as `View`, `Comment`, `Purchase`, and so on) and also how they relate to each other (categories, brands, keywords, and so on). For more information, see the [Tracking](https://developer.salesforce.com/docs/marketing/personalization/references/tracking.md) guide and [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md).

## Campaigns

Campaigns can be served in response to actions generated by the user interacting with the app:

- Personalization automatically handles In-App Message campaigns.
- "Push Notification" campaigns require Firebase Cloud Messaging, and some setup. For more information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md) and [`setFirebaseToken(String)`](#setfirebasetoken).
- Custom "Data" campaigns are handled by app-defined code. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and [`Campaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md).

## Constructors

### Evergage()

```java
public Evergage()
```

## Methods

| Method                                                                                                                                 | Description                                                                                                                                                                                                                                                                      | Modifier and Type           |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| [`getAccountId()`](#getaccountid)                                                                                                      | Returns the `accountId`, after it’s set via `setAccountId(String)`                                                                                                                                                                                                               | `abstract java.lang.String` |
| [`getAnonymousId()`](#getanonymousid)                                                                                                  | The user's anonymous ID. This ID is used if no authenticated ID is specified for the user via `setUserId(String)`.                                                                                                                                                               | `abstract java.lang.String` |
| [`getGlobalContext()`](#getglobalcontext)                                                                                              | A [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) that isn’t a [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) for tracking and personalization. This method is used when an app can’t use an `Activity` for each screen or page of the app.                                                                                       | `abstract Context`          |
| [`getInstance()`](#getinstance)                                                                                                        | Get the Personalization singleton.                                                                                                                                                                                                                                               | `static Evergage`           |
| [`getScreenForActivity(android.app.Activity activity)`](#getscreenforactivity)                                                         | A [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) for tracking and personalization. This method is used when an app can use an `Activity` for each screen or page of the app. Gets the Personalization `Screen` associated with the specified `Activity`.                          | `abstract Screen`           |
| [`getUserId()`](#getuserid)                                                                                                            | The authenticated user's ID, after it is set via `setUserId(String)`                                                                                                                                                                                                             | `abstract java.lang.String` |
| [`initialize(android.app.Application application)`](#initialize)                                                                       | Initialize Personalization by providing the Application from `onCreate()`.                                                                                                                                                                                                       | `static void`               |
| [`processIntent(android.content.Intent intent)`](#processintent)                                                                       | **Advanced**: Manually provide an Intent to Personalization for processing.                                                                                                                                                                                                      | `abstract boolean`          |
| [`reset()`](#reset)                                                                                                                    | **Advanced**: Resets Personalization so `start(ClientConfiguration)` can be called again with a different dataset, in order to support an app that changes its server environment (production, demo, QA, and so on) and wants to change the Personalization dataset accordingly. | `abstract void`             |
| [`setAccountAttribute(java.lang.String attributeName, java.lang.String attributeValue)`](#setaccountattribute)                         | Sets an attribute (a name-value pair) on the account.                                                                                                                                                                                                                            | `abstract void`             |
| [`setFirebaseToken(java.lang.String token)`](#setfirebasetoken)                                                                        | If the app uses Firebase Messaging, notify Personalization when the app's Firebase token changes, in order to support Personalization push notification campaigns.                                                                                                               | `abstract void`             |
| [`setLogLevel(int logLevel)`](#setloglevel)                                                                                            | Allows developers to adjust the threshold level of Personalization messages to log.                                                                                                                                                                                              | `static void`               |
| [`setUserAttribute(java.lang.String attributeName, java.lang.String attributeValue)`](#setuserattribute)                               | Sets an attribute (a name/value pair) on the user.                                                                                                                                                                                                                               | `abstract void`             |
| [`setUserId(java.lang.String userId)`](#setuserid)                                                                                     | The authenticated user's ID.                                                                                                                                                                                                                                                     | `abstract void`             |
| [`isServerConfigLoaded()`](#isserverconfigloaded)                                                                                      | Returns `true` when the SDK has started and successfully loaded server configuration. This means that the events are campaign-eligible.                                                                                                                                          | `abstract boolean`          |
| [`addOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener listener)`](#addonserverconfigloadedlistener)                  | Registers a listener to be called when server configuration is loaded.                                                                                                                                                                                                           | `abstract void`             |
| [`removeOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener listener)`](#removeonserverconfigloadedlistener)            | Removes a previously registered server-config-loaded listener.                                                                                                                                                                                                                   | `abstract void`             |
| [`start(ClientConfiguration clientConfiguration)`](#startclientconfiguration)                                                          | Starts Personalization with the specified configuration.                                                                                                                                                                                                                         | `abstract void`             |
| [`start(ClientConfiguration clientConfiguration, Evergage.OnSdkReadyListener listener)`](#startclientconfiguration-onsdkreadylistener) | Starts Personalization and invokes a callback when persisted state is loaded and the anonymous ID is stable.                                                                                                                                                                     | `abstract void`             |
| [`start(java.lang.String accountKey, java.lang.String dataset)`](#start)                                                               | Deprecated as of 1.3.0                                                                                                                                                                                                                                                           | `abstract void`             |

### initialize

```java
@MainThread
public static void initialize(@NonNull android.app.Application application)
```

Initialize Personalization by providing the `Application` from `onCreate()`. This method enables Personalization to follow `Activities`, so it may provide activity-related APIs & analytics, and also suspend operations while the app is in the background.

**important:** This is a required method.

**note:** Separate from [`start(ClientConfiguration)`](#startclientconfiguration), in order to support rare cases where start must be delayed.

**Parameters**

| Parameter     | Description                         |
| ------------- | ----------------------------------- |
| `application` | The `Application` from `onCreate()` |

### getInstance

```java
@NonNull
public static Evergage getInstance()
```

Get the Personalization singleton. Be sure to first call [`initialize(Application)`](#initialize) from the Application's `onCreate()`.

**Returns**

The Personalization singleton.

### start(ClientConfiguration)

```java
public abstract void start(@NonNull ClientConfiguration clientConfiguration)
```

Starts Personalization with the specified configuration.

Before calling this method, the app must determine that the user has consented to personalization services. We recommend calling this method from `Application.onCreate()`. For example code, see the [Startup](#startup) section in this article. Once started, subsequent calls to start will have no effect, unless `reset()` has been called due to an environment change.

**Parameters**

| Parameter             | Description                                    |
| --------------------- | ---------------------------------------------- |
| `clientConfiguration` | Client-specific Personalization configuration. |

**Since**

1.3.0

**See Also**

- [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md)
- [`reset()`](#reset)

### start(ClientConfiguration, OnSdkReadyListener)

```java
public abstract void start(@NonNull ClientConfiguration clientConfiguration, @NonNull Evergage.OnSdkReadyListener listener)
```

Starts Personalization with the specified configuration and invokes `listener` once the SDK completes loading the persisted state from disk.

This overload functions similar to [`start(ClientConfiguration)`](#startclientconfiguration), with the additional [`Evergage.OnSdkReadyListener`](#onsdkreadylistener) callback. Use this overload when your app needs a signal that the anonymous ID is stable before proceeding. For example, before passing [`getAnonymousId()`](#getanonymousid) to an outbound request.

There is no need to delay ordinary call tracking (`trackAction`, `viewItem`, and so on) until this callback is made. The SDK defers relevant auto-events until the anonymous ID is stable.

```java
evergage.start(new ClientConfiguration.Builder()
     .account("yourEvergageAccount")
     .dataset("yourEvergageDataset")
     .build(), new Evergage.OnSdkReadyListener() {
         @Override
         public void onSdkReady() {
             // Anonymous ID is now stable — safe to pass to outbound requests.
             String anonId = evergage.getAnonymousId();
         }
     });
```

**Parameters**

| Parameter             | Description                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `clientConfiguration` | Client-specific Personalization configuration.                                                      |
| `listener`            | Callback invoked on the main thread once persisted state has loaded and the anonymous ID is stable. |

**Since**

1.5.0

**See Also**

- [`start(ClientConfiguration)`](#startclientconfiguration)
- [`OnSdkReadyListener`](#onsdkreadylistener)
- [`reset`](#reset)

### start

**important:** Deprecated, as of 1.3.0. Use [start(ClientConfiguration)](#startclientconfiguration) instead.

```java
public abstract void start(@NonNull String accountKey, @NonNull String dataset)
```

**Parameters**

| Parameter    | Description                                        |
| ------------ | -------------------------------------------------- |
| `accountKey` | Account within Personalization to use.             |
| `dataset`    | Dataset within the Personalization account to use. |

**See Also**

- [`reset()`](#reset)

### reset

```java
public abstract void reset()
```

**note:** This is an advanced method.

Resets Personalization so [`start(ClientConfiguration)`](#startclientconfiguration) can be called again with a different dataset, in order to support an app that changes its server environment (production, demo, QA, etc) and wants to change the Personalization dataset accordingly.

Reset will clear settings, unsent actions, held campaigns, test campaign settings, `userId`, `accountId`, and unsent attributes.

Reset will keep existing campaign handlers, current screen visibility and items being viewed, since it would otherwise be cumbersome/confusing to require re-playing lifecycle methods, re-navigating to screens, re-setting items being viewed, etc.

Ideally the app will avoid environment churn:

- On app launch, if the user must select/confirm the environment before using the app, consider delaying the call to `start(ClientConfiguration)` to when the environment is chosen and avoid calling reset.
- Otherwise, if the user can immediately use the app with the current environment, call `start(ClientConfiguration)` as normal with the corresponding dataset. And when the environment later changes, and a different Personalization dataset is desired, call `reset` as demonstrated below.

**Recommended Usage**

```java
// If the app is changing to a different server environment and a different Personalization dataset is desired..
// Reset Personalization just before changing the environment:
Evergage evergage = Evergage.getInstance();
evergage.reset();

// ... app changes server environment

// Start Personalization again with the dataset to use with the new environment:
// See Evergage class doc for full example code.
evergage.setUserId(...);
evergage.start(...);
```

**User Logout / Consent Revocation**

Also call `reset()` when a user logs out or revokes consent. After reset, the SDK returns to a pre-start state. Tracking calls are dropped until [`start(ClientConfiguration)`](#startclientconfiguration) is called again.

```java
// On user logout or consent revocation:
Evergage evergage = Evergage.getInstance();
evergage.reset();

// ... user is on login or consent screen; tracking calls during this window are dropped ...

// When a user is ready and consent has been obtained:
evergage.setUserId(newUserId);
evergage.start(clientConfiguration);
```

### isServerConfigLoaded

```java
public abstract boolean isServerConfigLoaded()
```

Returns `true` when the SDK starts and successfully loads server configuration. This means that the events are campaign-eligible.

You can call this method from any thread. However, to perform the check-and-listen pattern, call [`addOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener)`](#addonserverconfigloadedlistener) on the main thread.

This state resets to `false` on `reset()`, or if the SDK is disabled by the server.

**Returns**

`true` if server configuration is loaded and events are campaign-eligible.

**Since**

1.5.0

**See Also**

- [`OnServerConfigLoadedListener`](#onserverconfigloadedlistener)
- [`addOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener)`](#addonserverconfigloadedlistener)

### addOnServerConfigLoadedListener

```java
public abstract void addOnServerConfigLoadedListener(@NonNull Evergage.OnServerConfigLoadedListener listener)
```

Registers a listener to call when the SDK loads its server configuration.

If configuration is already loaded, the listener is called immediately on the main thread.

Multiple listeners may be registered. Listeners are held via strong reference and must be removed using [`removeOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener)`](#removeonserverconfigloadedlistener) to avoid leaks.

To avoid a race where state changes between the check and registration, perform the check-and-register pattern ([`isServerConfigLoaded()`](#isserverconfigloaded) and this method) on the main thread.

**note:** Pass the same instance to this method and [`removeOnServerConfigLoadedListener(OnServerConfigLoadedListener)`](#removeonserverconfigloadedlistener). You can't remove inline lambdas — store the listener as a field and pass the reference to both methods.

**Parameters**

| Parameter  | Description                        |
| ---------- | ---------------------------------- |
| `listener` | The listener instance to register. |

**Since**

1.5.0

**See Also**

- [`isServerConfigLoaded()`](#isserverconfigloaded)
- [`removeOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener)`](#removeonserverconfigloadedlistener)

### removeOnServerConfigLoadedListener

```java
public abstract void removeOnServerConfigLoadedListener(@NonNull Evergage.OnServerConfigLoadedListener listener)
```

Removes a previously registered `server-config-loaded` listener.

**Parameters**

| Parameter  | Description                      |
| ---------- | -------------------------------- |
| `listener` | The listener instance to remove. |

**Since**

1.5.0

**See Also**

- [`addOnServerConfigLoadedListener(OnServerConfigLoadedListener)`](#addonserverconfigloadedlistener)

### getUserId

```java
@Nullable
public abstract String getUserId()
```

The authenticated user's ID, once set via `setUserId(String)`.

**Returns**

User's authenticated ID, if any, set via `setUserId`.

**See Also**

- [`setUserId(String)`](#setuserid)

### setUserId

```java
public abstract void setUserId(@Nullable String userId)
```

The authenticated user's ID. Setting this is critical to correlate the same user's activity across devices and platforms, and also makes it easier to find a user in Personalization.

When the authenticated ID is null, Personalization identifies the user with a generated anonymous ID. For more information, including how activity may be merged, see [`getAnonymousId()`](#getanonymousid).

You may call this method with `null` to make the user anonymous again. At that point, all new activity will be attributed to the anonymous user, and push notifications can only be sent to the anonymous user (based off the anonymous activity). So after a simple 'log out', you may wish to continue to call this method with the previously-authenticated user ID, to continue to be able to send push notifications to the authenticated user (based off the authenticated activity) etc. You decide when the user becomes truly anonymous again.

We recommend calling this method:

- With the ID, when the user successfully authenticates (logs in).
- With the ID, on app launch, as soon as possible after [`initialize(Application)`](#initialize), if the user is still authenticated, or previously authenticated but needs to log back in again. Personalization does not persist the ID across app restarts.
- With `null`, when the app decides the user should be anonymous again. This may not be on logout - see note about anonymous activity above. Calling this method with `null` will also [`setAccountId(String)`](#setaccountid) to null.

**Parameters**

| Parameter | Description                                                     |
| --------- | --------------------------------------------------------------- |
| `userId`  | The user's authenticated ID, or `null` to go back to anonymous. |

**See Also**

- [`getUserId()`](#getuserid)
- [`getAnonymousId()`](#getanonymousid)

### getAnonymousId

```java
@Nullable
public abstract String getAnonymousId()
```

The user's anonymous ID, which will be used if no authenticated ID is specified for the user via [`setUserId(String)`](#setuserid).
The anonymous ID is a UUID generated by Personalization that is unique per app installation. When a user transitions from anonymous to authenticated (via `setUserId(String)`), the previous activity while anonymous will be merged into the authenticated user if 'Merge Anonymous Users' is enabled in the Personalization web app.

This ID should be passed in SmartSearch requests if `getUserId()` returns `null`.

**Returns**

User's anonymous ID, `null` if Personalization is disabled or not initialized.

**See Also**

- [`getUserId()`](#getuserid)

### setUserAttribute

```java
public abstract void setUserAttribute(@NonNull String attributeName, @Nullable String attributeValue)
```

Sets an attribute (a name/value pair) on the user. The new value will be sent to the Personalization server with the next event.

**Parameters**

| Parameter        | Description                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `attributeName`  | The name for the user attribute.                                                             |
| `attributeValue` | The new value of the user attribute, which replaces any existing value. Set `null` to clear. |

### getAccountId

```java
@Nullable
public abstract String getAccountId()
```

Returns the `accountId`, after set via `setAccountId(String)`.

**Returns**

User's account ID.

**See Also**

- [`setAccountId(String)`](#setaccountid)

### setAccountId

```java
public abstract void setAccountId(@Nullable String accountId)
```

The optional account this user belongs to. Set this property to track which of your accounts inside the Personalization dataset and account your users belong to. If account is no longer applicable, it can be set to `null`.

**note:** This is not your main accountKey passed in to [`start(ClientConfiguration)`](#startclientconfiguration).

**Parameters**

| Parameter   | Description                           |
| ----------- | ------------------------------------- |
| `accountId` | Optional account the user belongs to. |

**See Also**

- [`getAccountId()`](#getaccountid)

### setAccountAttribute

```java
public abstract void setAccountAttribute(@NonNull String attributeName, @Nullable String attributeValue)
```

Sets an attribute (a name/value pair) on the account. The new value will be sent to the Personalization server with the next event.

**Parameters**

| Parameter        | Description                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `attributeName`  | The name for the account attribute.                                                             |
| `attributeValue` | The new value of the account attribute, which replaces any existing value. Set `null` to clear. |

### setFirebaseToken

```java
public abstract void setFirebaseToken(String token)
```

If the app uses Firebase Cloud Messaging, provide the Firebase token to Personalization to support Personalization push notification campaigns.

**Example code:**

```java
// From MessagingService implementation:
// Note, onNewToken is not called on every app start, only when token actually changes, which is rare.
@Override
public void onNewToken(String token) {
    super.onNewToken(token);
    Evergage.getInstance().setFirebaseToken(token);
}
// Since the above is rarely called, and might be called before user grants permission,
// also execute this upon app launch, and ideally on change of related user permission:
FirebaseMessaging.getInstance().getToken().addOnSuccessListener(token -> Evergage.getInstance().setFirebaseToken(token));
```

This method will have no effect if you do not enable support for push notifications. For more information, see [`ClientConfiguration.usePushNotifications)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#usepushnotifications).

Personalization will only send push notifications to the most recent user. For more information, see [`setUserId(String)`](#setuserid).

While Personalization automatically tracks clicks/opens for typical Firebase push notification, see [`Context.trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackclickthroughintent) and [`Context.trackClickthrough(Map)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackclickthroughmap) for when you must call a method to track the click.

For additional information, see [Push Notifications](https://developer.salesforce.com/docs/marketing/personalization/references/push-notifications.md)

**Parameters**

| Parameter | Description         |
| --------- | ------------------- |
| `token`   | The Firebase token. |

**Since:**

1.3.0

**See Also**

- [`ClientConfiguration.usePushNotifications()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#usepushnotifications)
- [`setUserId(String)`](#setuserid)
- [`Context.trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackclickthroughintent)
- [`Context.trackClickthrough(Map)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackclickthroughmap)

### getScreenForActivity

```java
@MainThread
@Nullable
public abstract Screen getScreenForActivity(@NonNull android.app.Activity activity)
```

A [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) associated with an `Activity` for tracking and personalization, when an app can use an `Activity` for each screen or page of the app. If your app cannot use an `Activity` for each screen or page, you can instead use [`getGlobalContext()`](#getglobalcontext).

This method may return `null` if:

- The Personalization Android SDK was not initialized in the application's `onCreate()`
- This method is called from outside the main thread
- The `Activity` is ignorable
- This method is called before the `Activity`'s `super.onCreate()` call, or after `super.onDestroy` call

**Parameters**

| Parameter  | Description                                              |
| ---------- | -------------------------------------------------------- |
| `activity` | The activity for which to get an Personalization Screen. |

**Returns**

The `Screen` associated with the specified `Activity`, or `null` as documented above.

### getGlobalContext

```java
@Nullable
public abstract Context getGlobalContext()
```

A [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) that is not a [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) for tracking and personalization, when an app can't use an `Activity` for each screen or page of the app. If your app can use an `Activity` for each screen or page, you can instead use the [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) returned by [`getScreenForActivity(Activity)`](#getscreenforactivity). The `getScreenForActivity(Activity)` method automatically cleans up resources and stops timing and tracking when the `Activity` is stopped or destroyed.

You can also use the `getGlobalContext()` method in the following scenarios:

- If your app uses a `Fragment` per app screen
- If your app uses a development framework that doesn't produce an accessible `Activity` per screen
- If your app uses a decoupled architecture where no `Activity` is easily accessible

When using `globalContext`, you lose certain cleanup and safety mechanisms the SDK automatically provides for a [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md). Therefore, you must manually carry out the following operations, whenever and wherever applicable.

- Stop accumulating view time on an item:
  - After invoking any of the View APIs (such as, [`Context.viewItem(com.evergage.android.promote.Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#viewitem)), you must indicate when the item is no longer being viewed by calling the View API again with a `null` value for the item parameter: `viewItem(null)`.
- Remove the [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md) at the end of its lifecycle:
  - After using [`Context.setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler), you'll need to indicate when to remove the handler by invoking the method again with a `null` value for the handler: `setCampaignHandler(null, "sameTargetUsedEarlier")`.
  - If the handler is associated with a specific screen or UI component of the app, it must be removed when the screen or UI component is being removed. Otherwise, the handler can contain strong references to objects, preventing them from being garbage collected. Additionally, the handler might attempt to handle a campaign, leading to crashes or unexpected behavior caused by the use of UI-related objects beyond their intended lifecycle.

**Returns**

A non-[`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md) global `Context` for tracking and personalization. `null` if the Personalization SDK is disabled or not initialized.

**See Also**

- [`getScreenForActivity(Activity)`](#getscreenforactivity)

### processIntent

```java
public abstract boolean processIntent(@NonNull android.content.Intent intent)
```

**Advanced:** Manually provide an Intent to Personalization for processing.

Typically, this method is not called directly, but instead automatically called by [`EvergageActivity`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage-activity.md) to support easily and codelessly managing test campaigns from the device in debug/debuggable builds by opening test URLs in the mobile browser. For more information on testing your campaigns, see [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md).

However, if `EvergageActivity` is completely removed (not recommended), this method can be used to provide the related URLs to Personalization. Simply provide an `Intent` with the desired Uri. If deciding to move the intent filter to an existing app `Activity`, be aware that URL handling is another launch point for an `Activity`, potentially resulting in multiple instances/tasks with that `Activity`, depending on `launchMode`, `taskAffinity`, etc.

**note:** The URL formats below are not what you type into the mobile browser on the device. For more information on supported URL formats, see [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/testing.md). Android typically requires a redirect or link-tap from the mobile browser to trigger the intent-filter. The URL formats below are after that redirect/link.

**Test URL formats**

| Purpose                    | URL Format                   | Description                                                                                                                                                                                                                       |
| -------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Test all campaigns         | `<URLScheme>://test/all`     | In addition to default behavior of showing mobile campaigns in `Published` state, also show mobile campaigns that are in `Test` state. All campaign rules will still be active.                                                   |
| Test a specific experience | `<URLScheme>://test/<ExpId>` | In addition to default behavior of showing mobile campaigns in `Published` state, also show the particular experience of a mobile campaign, regardless of that campaign's state and rules that normally determine when its shown. |
| Stop testing               | `<URLScheme>://test/none`    | Return to the default behavior of showing mobile campaigns in `Published` state only.                                                                                                                                             |

For the URL formats listed in the preceding table:

- `<URLScheme>` is the Personalization-generated URL scheme for the app, which is located in the Personalization UI: Select **Dataset**, then **Settings** > **Sources** > **Apps** > **(this app)** > **URL Scheme:** (format "`evgxxxxx`").
- `<ExpID>` is the ID of a specific campaign experience, which can be found in the Personalization UI: Select **Dataset**, then **Campaigns** > **Campaign Summary** of the campaign the experience is in.
- These URLs do not aggregate or combine. The most recent one determines the behavior.
- Testing lasts for 30 minutes, or until app termination or another test URL is entered.

**Parameters**

| Parameter | Description                                 | Returns                                              |
| --------- | ------------------------------------------- | ---------------------------------------------------- |
| `intent`  | The `Intent` for Personalization to process | `true`, if the `Intent` was Personalization-specific |

### setLogLevel

```java
public static void setLogLevel(int logLevel)
```

Allows developers to adjust the threshold level of Personalization messages to log. Usage of this method is typically unnecessary. For initial default levels, see [`LogLevel`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/loglevel.md).

If you're using this method, you may call it before [`initialize(android.app.Application)`](#initialize).

Recommended to use only during development in `DEBUG` builds:

```java
if (BuildConfig.DEBUG) {
    Evergage.setLogLevel(LogLevel.INFO);
}
```

**Parameters**

| Parameter  | Description                   |
| ---------- | ----------------------------- |
| `logLevel` | See [`LogLevel`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/loglevel.md) |

## Nested Interfaces

### OnSdkReadyListener

Callback interface notified when the SDK has finished loading persisted state from disk and is fully ready to track with a stable anonymous ID.

Use this listener when your app needs to read [`getAnonymousId()`](#getanonymousid) before making an outbound request.

```java
public static interface Evergage.OnSdkReadyListener
```

#### onSdkReady()

```java
void onSdkReady()
```

Called on the main thread once persisted state has loaded and the anonymous ID is stable.

**Since**

1.5.0

**See Also**

- [`start(ClientConfiguration, OnSdkReadyListener)`](#startclientconfiguration-onsdkreadylistener)
- [`OnServerConfigLoadedListener`](#onserverconfigloadedlistener)

### OnServerConfigLoadedListener

Listener notified when server configuration has loaded and events are campaign-eligible.

```java
public static interface Evergage.OnServerConfigLoadedListener
```

#### onServerConfigLoaded(Evergage evergage)

```java
void onServerConfigLoaded(@NonNull Evergage evergage)
```

Called on the main thread when server configuration has loaded and events are campaign-eligible.

This callback can fire more than once, for example after `reset()` and restart, or if the server disables and then re-enables the SDK.

**Parameters**

| Parameter  | Description                                              |
| ---------- | -------------------------------------------------------- |
| `evergage` | The Personalization instance whose server config loaded. |

**Since**

1.5.0

**See Also**

- [`isServerConfigLoaded()`](#isserverconfigloaded)
- [`addOnServerConfigLoadedListener(Evergage.OnServerConfigLoadedListener)`](#addonserverconfigloadedlistener)
