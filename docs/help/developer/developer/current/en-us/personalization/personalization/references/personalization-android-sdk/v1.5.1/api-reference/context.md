---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5caf0a0365e42e291bda4a4da40c029878173fc009808d220647f1247be84ceb
title: Interface Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/api-reference/context.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f9c6f7bd37ec7a3763b75d8c92b530bf58995746a62decbfa1130e6792d1cf2
products:
  - Salesforce Personalization
---
# Interface Context

Provides APIs to handle data campaigns, track Item views and interactions, and track manual actions, all within a lifecycle-managed context such as `[Screen](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md)`.

```java
public interface Context
```

Typically used as `[Evergage.getScreenForActivity(android.app.Activity)](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity)`, and if necessary, `[Evergage.getGlobalContext()](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getglobalcontext)` for behavior outside of an Activity.

## Method Summary

| Method                                                                                                          | Modifier and Type | Description                                                                                                                |
| --------------------------------------------------------------------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `[addToCart(LineItem lineItem)](#addtocart)`                                                                    | `void`            | Tracks that a line item is being added to the shopping cart.                                                               |
| `[removeFromCart](#removefromcart)`                                                                             | `void`            | Tracks that a line item is being removed from the shopping cart.                                                           |
| `[viewCart](#viewcart)`                                                                                         | `void`            | Tracks an entire shopping cart, which will update/replace the entire state of the mirrored cart in Personalization.        |
| `[comment(Item item)](#comment)`                                                                                | `void`            | Tracks that an item was commented on.                                                                                      |
| `[favorite(Item item)](#favorite)`                                                                              | `void`            | Tracks that an item was marked by the user as a favorite item.                                                             |
| `[isActive()](#isactive)`                                                                                       | `boolean`         | Whether this context is active or not.                                                                                     |
| `[purchase(Order order)](#purchase)`                                                                            | `void`            | Tracks that an order was purchased.                                                                                        |
| `[review(Item item)](#review)`                                                                                  | `void`            | Tracks that an item was reviewed, with no additional details.                                                              |
| `[review(Item item, Review reviewDetails)](#reviewitem-review)`                                                 | `void`            | Tracks that an item was reviewed, with the contents (optional) of the review.                                              |
| `[setCampaignHandler(CampaignHandler handler, java.lang.String target)](#setcampaignhandler)`                   | `void`            | To optionally support custom 'Data' campaigns, register a campaign handler for the app-defined target within this context. |
| `[share(Item item)](#share)`                                                                                    | `void`            | Tracks that an item was shared, for instance by email or on a social network.                                              |
| `[trackAction(java.lang.String action)](#trackaction)`                                                          | `void`            | Sends an event to Personalization describing an action to track.                                                           |
| `[trackClickthrough(Campaign campaign)](#trackclickthrough)`                                                    | `void`            | Tracks a clickthrough for the provided data campaign.                                                                      |
| `[trackClickthrough(android.content.Intent notificationIntent)](#trackclickthroughintent)`                      | `void`            | Track an uncommonly handled push notification clickthrough that can't be automatically tracked.                            |
| `[trackClickthrough(java.util.Map<java.lang.String,java.lang.String> notificationData)](#trackclickthroughmap)` | `void`            | Track an uncommonly handled push notification clickthrough that can't be automatically tracked.                            |
| `[trackDismissal(Campaign campaign)](#trackdismissal)`                                                          | `void`            | Tracks a dismissal for the provided data campaign.                                                                         |
| `[trackImpression(Campaign campaign)](#trackimpression)`                                                        | `void`            | Tracks an impression for the provided data campaign.                                                                       |
| `[viewCategory(Category category)](#viewcategory)`                                                              | `void`            | Tracks that a category is being viewed.                                                                                    |
| `[viewCategory(Category category, java.lang.String actionName)](#viewcategorycategory-string)`                  | `void`            | Same as `viewCategory(Category)` but with a different action name to distinguish this View Category.                       |
| `[viewItem(Item item)](#viewitem)`                                                                              | `void`            | Tracks that an item is being viewed.                                                                                       |
| `[viewItem(Item item, java.lang.String actionName)](#viewitemitem-string)`                                      | `void`            | Same as `viewItem(Item)` but with a different action name to distinguish this View Item.                                   |
| `[viewItemDetail(Item item)](#viewitemdetail)`                                                                  | `void`            | Tracks that the details of an item are being viewed, such as other product images or a specifications tab.                 |
| `[viewItemDetail(Item item, java.lang.String actionName)](#viewitemdetailitem-string)`                          | `void`            | Same as `viewItemDetail(Item)` but with a different action name to distinguish this View Item Detail.                      |
| `[viewTag(Tag tag)](#viewtag)`                                                                                  | `void`            | Tracks that a tag is being viewed.                                                                                         |
| `[viewTag(Tag tag, java.lang.String actionName)](#viewtagtag-string)`                                           | `void`            | Same as `viewTag(Tag)` but with a different action name to distinguish this View Tag.                                      |

### isActive

```java
boolean isActive()
```

Whether this context is active or not.

A typical Screen context is active when `[Screen.isRunning()](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md#isrunning)` and the app and user are active.

Besides some initial setup just before becoming visible (`setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`, `viewItem(com.evergage.android.promote.Item)`, and so on), activity generally occurs while a context is active. Context activity, in addition to app state and user idleness, can affect campaign delivery. For more information, see `[setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)](#setcampaignhandler)`.

**Returns**

`true`, if this context is active.

### setCampaignHandler

```java
void setCampaignHandler(@Nullable CampaignHandler handler, @NonNull String target)
```

To optionally support custom data campaigns, register a campaign handler for the app-defined target within this context. Can set a `null` handler for a target to clear.

The "target" is an app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. See `[Campaign.getTarget()](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md#gettarget)`.

While the context, app, and user are active, the handler can receive asynchronous callbacks (on the main thread) with campaigns for the target, in response to actions or events sent. The handler code must show or update the campaign to the user, when appropriate. For example code, see `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`.

Campaigns can be held for delivery while either:

- The context, app, or user is inactive
- No handler is found for the campaign's target within this context

For each context and target, only the most recent campaign is held.

Lifecycle details:

- For an Activity, it’s recommended to always get `[Evergage.getScreenForActivity(Activity)](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity)` and call this method just before becoming visible, specifically in `onStart()`. For example code, see `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`.
- In order to prevent accidental leaks in the `CampaignHandler`, a Screen has a limited time to become visible, after which its handlers and held campaigns are cleared.
- When a screen transitions to not visible `onStop()`, all handlers and held campaigns are cleared.

**Parameters:**

| Parameter | Description                                                                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `handler` | The campaign handler this context must use for the specified target.                                                                                                                       |
| `target`  | App-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For more information, see `[Campaign.getTarget()](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md#gettarget)`. |

**See Also**

- `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`
- `[Campaign](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md)`

### trackImpression

```java
void trackImpression(@NonNull Campaign campaign)
```

Tracks an impression for the provided data campaign. Call this method after showing the campaign to the user or if the campaign would be shown but the user is in the control group. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`.

**Parameters:**

| Parameter  | Description                                             |
| ---------- | ------------------------------------------------------- |
| `campaign` | The campaign for which an impression should be tracked. |

**See Also**

- [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)

### trackDismissal

```java
void trackDismissal(@NonNull Campaign campaign)
```

Tracks a dismissal for the provided data campaign. Call this method after showing the campaign to the user and the user dismissed the campaign. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`.

| Parameter  | Description                                           |
| ---------- | ----------------------------------------------------- |
| `campaign` | The campaign for which a dismissal should be tracked. |

**See Also**

- `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`

### trackClickthrough

```java
void trackClickthrough(@NonNull Campaign campaign)
```

Tracks a clickthrough for the provided data campaign. Call this method after showing the campaign to the user and the user clicked campaign content. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`.

**Parameters**

| Parameter  | Description                                              |
| ---------- | -------------------------------------------------------- |
| `campaign` | The campaign for which a clickthrough should be tracked. |

**See Also**

- `[CampaignHandler](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)`

### trackClickthrough(Map)

```java
void trackClickthrough(@NonNull Map < String, String > notificationData)
```

Track an uncommonly handled push notification clickthrough that can't be automatically tracked.

Personalization automatically tracks clicks/opens from Firebase notifications received in the background, and from Firebase notifications received in the foreground that your app chooses to handle by launching an activity in the default `launchMode` "standard" (for example, intent did not have flags such as `FLAG_ACTIVITY_CLEAR_TOP`). Any Activity using a different `launchMode` can enable tracking by calling `setIntent` within `onNewIntent`, as shown in the following example.

```java
@Override
protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    setIntent(intent);
}
```

This tracking method may be required if you manually render a notification from the push. For example, if the Firebase notification is received while the app is in the foreground, it is not automatically shown - instead `FirebaseMessagingService#onMessageReceived` is called. At this point your app can decide if it wants to manually show a notification. For example code using notifications, see `[trackClickthrough(Intent)](#trackclickthroughintent)`.

The following code example uses an `AlertActivity`/`Dialog`.

```java
// In Firebase Messaging Service
@Override
public void onMessageReceived(final RemoteMessage remoteMessage) {
    super.onMessageReceived(remoteMessage);

    Map & lt;
    String, String & gt;
    data = remoteMessage.getData();
    RemoteMessage.Notification notification = remoteMessage.getNotification();
    if (notification == null) {
        // ... process data, but typically nothing to show user unless content within data
        return;
    }

    // ...app logic decides to show an alert-styled Activity...

    Intent alertIntent = new Intent(this, AlertActivity.class);
    alertIntent.addFlags(Intent.FLAG_ACTIVITY_NO_ANIMATION);
    alertIntent.putExtra("remoteMessage", remoteMessage);
    startActivity(alertIntent);
}

// In your app manifest
<activity
    android: name = ".AlertActivity"
    android: launchMode = "singleInstance"
    android: taskAffinity = ""
    android: excludeFromRecents = "true"
    android: noHistory = "true" / >

// AlertActivity
public class AlertActivity extends Activity {
    private AlertDialog currentDialog;

    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setVisible(false);
        handleAlertIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        // Another potential alert has arrived
        handleAlertIntent(intent);
    }

    private void handleAlertIntent(Intent intent) {
        overridePendingTransition(0, 0);
        Parcelable parcelable = intent != null ? intent.getParcelableExtra("remoteMessage") : null;
        final RemoteMessage remoteMessage = (parcelable instanceof RemoteMessage) ? (RemoteMessage) parcelable : null;
        if (remoteMessage != null && remoteMessage.getNotification() != null) {
            // New dialog build
            AlertDialog.Builder builder = new AlertDialog.Builder(this)
                .setTitle(remoteMessage.getNotification().getTitle())
                .setMessage(remoteMessage.getNotification().getBody())
                .setPositiveButton("OK", new DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(DialogInterface dialogInterface, int i) {

                        // *** TRACKING THE CLICK: ***
                        com.evergage.android.Context globalContext = Evergage.getInstance().getGlobalContext();
                        if (globalContext != null) {
                            globalContext.trackClickthrough(remoteMessage.getData());
                        }

                        exitIfNoContent(dialogInterface);
                    }
                });

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1) {
                builder.setOnDismissListener(new DialogInterface.OnDismissListener() {
                    @Override
                    public void onDismiss(DialogInterface dialogInterface) {
                        exitIfNoContent(dialogInterface);
                    }
                });
            } else {
                builder.setOnCancelListener(new DialogInterface.OnCancelListener() {
                    @Override
                    public void onCancel(DialogInterface dialogInterface) {
                        exitIfNoContent(dialogInterface);
                    }
                });
            }

            // Remove previous dialog
            AlertDialog previousDialog = currentDialog;
            currentDialog = null;
            if (previousDialog != null) {
                previousDialog.hide();
            }

            // Show new dialog
            currentDialog = builder.create();
            currentDialog.show();
        }

        exitIfNoContent(null);
    }

    private void exitIfNoContent(@Nullable DialogInterface dialogBeingDismissed) {
        if (currentDialog != null && currentDialog != dialogBeingDismissed) {
            return;
        }

        currentDialog = null;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            finishAndRemoveTask();
        } else {
            finish();
        }
        overridePendingTransition(0, 0);
    }
}
```

**Parameters**

| Parameter          | Description                                                                    |
| ------------------ | ------------------------------------------------------------------------------ |
| `notificationData` | Pass `remoteMessage.getData()`, after it's been manually rendered and clicked. |

**Since**

1.3.0

**See Also**

- `[trackClickthrough(Intent)](#trackclickthroughintent)`
- `[ClientConfiguration.usePushNotifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#usepushnotifications)`
- `[Evergage.setFirebaseToken(String)](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#setfirebasetoken)`

### trackClickthrough(Intent)

```java
void trackClickthrough(@NonNull android.content.Intent notificationIntent)
```

Track an uncommonly handled push notification clickthrough that can't be automatically tracked.

Personalization automatically tracks clicks/opens from Firebase notifications received in the background, and from Firebase notifications received in the foreground that your app chooses to handle by launching an activity in the default `launchMode` "standard" (for example, intent did not have flags such as `FLAG_ACTIVITY_CLEAR_TOP`). Any Activity using a different `launchMode` can enable tracking by calling setIntent within `onNewIntent:`.

```java
@Override
protected void onNewIntent(Intent intent) {
    super.onNewIntent(intent);
    setIntent(intent);
}
```

This tracking method may be required if you manually render a Notification from the push. For example, if the Firebase notification is received while the app is in the foreground, it is not automatically shown - instead `FirebaseMessagingService#onMessageReceived` is called. At this point your app can decide if it wants to manually show a notification. See `[trackClickthrough(Map)](#trackclickthroughmap)` for an example using an `AlertActivity`/`Dialog`.

The following is example code that uses intents for an `Activity` and `BroadcastReceiver`.

```java
// In the FirebaseMessagingService:
@Override
public void onMessageReceived(final RemoteMessage remoteMessage) {
    super.onMessageReceived(remoteMessage);

    Map<String, String> data = remoteMessage.getData();
    RemoteMessage.Notification notification = remoteMessage.getNotification();
    if (notification == null) {
        // ... process data, but typically nothing to show user unless content within data
        return;
    }

    // ...app logic decides to show an alert-styled Activity...

    // Need to get RemoteMessage data into intent extras for tracking
    Bundle bundle = new Bundle();
    Map<String, String> data = remoteMessage.getData();
    if (data != null) {
        for (Map.Entry<String, String> entry : data.entrySet()) {
            bundle.putString(entry.getKey(), entry.getValue());
        }
    }
    // Your app might instead have a specific id in remoteMessage.getData()
    int notificationId = RANDOM.nextInt(Integer.SIZE-1);
    bundle.putInt("notificationId", notificationId);

    // See https://developer.android.com/training/notify-user/build-notification

    // This Activity intent should automatically track, though you may need onNewIntent (see method doc above)
    Intent activityIntent = new Intent(this, MainActivity.class);
    activityIntent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
    activityIntent.putExtras(bundle);
    PendingIntent pendingActivityIntent = PendingIntent.getActivity(this, 0, activityIntent, PendingIntent.FLAG_ONE_SHOT);

    // This non-Activity intent's click handler will need to use this method to track, see AlertBroadcastReceiver below
    Intent broadcastIntent = new Intent(this, AlertBroadcastReceiver.class);
    broadcastIntent.setAction("Action");
    broadcastIntent.putExtras(bundle);
    PendingIntent pendingBroadcastIntent = PendingIntent.getBroadcast(this, 0, broadcastIntent, PendingIntent.FLAG_ONE_SHOT);

    NotificationCompat.Builder notificationBuilder =
        new NotificationCompat.Builder(this, "default")
            .setContentTitle(remoteMessage.getNotification().getTitle())
            .setContentText(remoteMessage.getNotification().getBody())
            .setSmallIcon(R.mipmap.ic_launcher)
            .setAutoCancel(true)
            .setContentIntent(pendingActivityIntent)
            .addAction(R.mipmap.ic_launcher, "Action", pendingBroadcastIntent);

    NotificationManager notificationManager = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        NotificationChannel channel = new NotificationChannel(
            "default", "Notifications", NotificationManager.IMPORTANCE_DEFAULT);
        notificationManager.createNotificationChannel(channel);
    }
    notificationManager.notify(notificationId, notificationBuilder.build());
}


// In your app manifest:
<receiver
    android:name=".AlertBroadcastReceiver"
    android:exported="false" />


// AlertBroadcastReceiver:
public class AlertBroadcastReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        int notificationId = intent.getIntExtra("notificationId", -1);
        NotificationManager notificationManager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (notificationId >= 0 && notificationManager != null) {
            // Clear notification:
            notificationManager.cancel(notificationId);

            // *** TRACKING THE CLICK: ***
            com.evergage.android.Context globalContext = Evergage.getInstance().getGlobalContext();
            if (globalContext != null) {
                globalContext.trackClickthrough(intent);
            }

            // ...any app-specific processing
        }
    }
}
```

**Parameters**

| Parameter            | Description                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `notificationIntent` | The intent containing extras from the original `remoteMessage.getData()`, after the notification has been manually rendered and clicked |

**Since**

1.3.0

**See Also**

- `[trackClickthrough(Map)](#trackclickthroughmap)`
- `[ClientConfiguration.usePushNotifications](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/clientconfiguration.md#usepushnotifications)`
- `[Evergage.setFirebaseToken(String)](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#setfirebasetoken)`

### viewItem

```java
void viewItem(@Nullable Item item)
```

Tracks that an item is being viewed.

Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the item is known at that time.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until `viewItem` or `[viewItemDetail(com.evergage.android.promote.Item)](#viewitemdetail)` are called again.

**Parameters**

| Parameter | Description            |
| --------- | ---------------------- |
| `item`    | The item being viewed. |

**See Also**

- `[viewItem(Item, String)](#viewitemitem-string)`

### viewItem(Item, String)

```java
void viewItem(@Nullable Item item,
    @Nullable String actionName)
```

Same as `[viewItem(Item)](#viewitem)` but with a different action name to distinguish this View Item. Only tracks an action if item is non-null.

**Parameters**

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `item`       | The item being viewed.          |
| `actionName` | Optional different action name. |

**Since**

1.3.0

### viewItemDetail

```java
void viewItemDetail(@Nullable Item item)
```

Tracks that the details of an item are being viewed, such as other product images or a specifications tab. Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the item is known at that time.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until this method or `[viewItem(com.evergage.android.promote.Item)](#viewitem)` are called again.

**Parameters**

| Parameter | Description                              |
| --------- | ---------------------------------------- |
| `item`    | The item whose details are being viewed. |

**See Also**

- `[viewItemDetail(Item, String)](#viewitemdetailitem-string)`

### viewItemDetail(Item, String)

```java
void viewItemDetail(@Nullable Item item,
    @Nullable String actionName)
```

Same as `[viewItemDetail(Item)](#viewitemdetail)` but with a different action name to distinguish this View Item Detail.

Only tracks an action if the item is non-null.

**Parameters**

| Parameter    | Description                              |
| ------------ | ---------------------------------------- |
| `item`       | The item whose details are being viewed. |
| `actionName` | Optional different action name.          |

**Since**

1.3.0

### viewCategory

```java
void viewCategory(@Nullable Category category)
```

Tracks that a category is being viewed.

Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the category is known at that time.

**Parameters**

| Parameter  | Description                |
| ---------- | -------------------------- |
| `category` | The category being viewed. |

**See Also**

- `[viewCategory(Category, String)](#viewcategorycategory-string)`

### viewCategory(Category, String)

```java
void viewCategory(@Nullable Category category,
    @Nullable String actionName)
```

Same as `[viewCategory(Category)](#viewcategory)` but with a different action name to distinguish this View Category.

Only tracks an action if the category is non-null.

**Parameters**

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `category`   | The category being viewed.      |
| `actionName` | Optional different action name. |

**Since**

1.3.0

### viewTag

```java
void viewTag(@Nullable Tag tag)
```

Tracks that a tag is being viewed. Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the tag is known at that time.

**Parameters**

| Parameter | Description           |
| --------- | --------------------- |
| `tag`     | The tag being viewed. |

**See Also**

- `[viewTag(Tag, String)](#viewtagtag-string)`

### viewTag(Tag, String)

```java

void viewTag(@Nullable Tag tag,
    @Nullable String actionName)
```

Same as `[viewTag(Tag)](#viewtag)` but with a different action name to distinguish this View Tag. Only tracks an action if the tag is non-null.

**Parameters**

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `tag`        | The tag being viewed.           |
| `actionName` | Optional different action name. |

**Since**

1.3.0

### addToCart

```java
void addToCart(@NonNull LineItem lineItem)
```

Tracks that a line item is being added to the shopping cart.

**Parameters**

| Parameter  | Description                                                                                                                                                                                                                                                                                                                  |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lineItem` | The line item being added. The `[LineItem.item](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/lineitem.md#item)` must be a `[Product](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md)` with a non-null `[Product.price](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md#price)`. If there is no price, the SDK doesn’t send the event and logs an error in Logcat identifying the product ID. |

### removeFromCart

```java
void removeFromCart(@NonNull LineItem lineItem);
```

Tracks that a line item is being removed from the shopping cart.

**Parameters**

| Parameter  | Description                                                                                                                                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lineItem` | The line item being removed. The `[LineItem.item](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/lineitem.md#item)` must be a `[Product](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md)` with a non-null `[Product.price](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md#price)`. If there is no price, the SDK doesn’t send the event and logs an error in Logcat identifying the product ID. |

**Since**

1.4.0

### viewCart

```java
void viewCart(@NonNull Order order)
```

Tracks an entire shopping cart, which will update/replace the entire state of the mirrored cart in Personalization. A cart can be considered an "open" order. Most carts will not have an `orderId`, and so the field can be left un-set.

**Parameters**

| Parameter | Description                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `order`   | The entire cart being viewed. Each `[LineItem.item](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/lineitem.md#item)` must be a `[Product](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md)` with a non-null `[Product.price](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md#price)`. If there is no price for a product in a line item, the SDK drops the line item and logs an error in Logcat identifying the product ID. If every line item in the order is invalid, the SDK doesn’t send the event. |

**Since**

1.4.0

### purchase

```java
void purchase(@NonNull Order order)
```

Tracks that an order was purchased. If the order contains no `lineItems`, the lineItems currently in the cart will be used. If `orderId` is set and multiple purchase events are received for the same `orderId`, only the first will be used (all others will be ignored.)

**Parameters**

| Parameter | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `order`   | The order that was purchased. Each `[LineItem.item](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/lineitem.md#item)` must be a `[Product](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md)` with a non-null `[Product.price](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/product.md#price)`. If there is no price for a product in a line item, the SDK drops the line item and logs an error in Logcat identifying the product ID. If every line item in the order is invalid, the SDK doesn’t send the event. A revenue only order built with only `[totalValue](https://developer.salesforce.com/docs/marketing/personalization/references/item-reference/order.md#totalvalue)` and no `lineItems`, aren't affected. |

### review

```java
void review(@NonNull Item item)
```

Tracks that an item was reviewed, with no additional details. Equivalent of calling `[review(Item, Review)](#reviewitem-review)` with null for the optional review details.

**Parameters**

| Parameter | Description                 |
| --------- | --------------------------- |
| `item`    | The item that was reviewed. |

### review(Item, Review)

```java
void review(@NonNull Item item,
            @Nullable Review reviewDetails)
```

Tracks that an item was reviewed, with the contents (optional) of the review.

**Parameters**

| Parameter       | Description                                              |
| --------------- | -------------------------------------------------------- |
| `item`          | The item that was reviewed.                              |
| `reviewDetails` | The optional contents of the review, such as the rating. |

### share

```java
void share(@NonNull Item item)
```

Tracks that an item was shared, for instance by email or on a social network.

**Parameters**

| Parameter | Description               |
| --------- | ------------------------- |
| `item`    | The item that was shared. |

### comment

```java
void comment(@NonNull Item item)
```

Tracks that an item was commented on. For instance, an article or blog might accept comments.

**Parameters**

| Parameter | Description                     |
| --------- | ------------------------------- |
| `item`    | The item that was commented on. |

### favorite

```java
void favorite(@NonNull Item item)
```

Tracks that an item was marked by the user as a favorite item. This is an explicit action taken by the user (often indicated by a single star).

**Parameters**

| Parameter | Description                           |
| --------- | ------------------------------------- |
| `item`    | The item that was marked as favorite. |
