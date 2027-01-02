---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79c888af26a2cfcee46e53d5691c8c605d51bfa0a460803eb5a0190b2a61c7dd
title: Interface Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/api-reference/context.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b5edeb3b0f3baeae9e0eab23e38a69facb24715e05696570d7b10062e50e12b
products:
  - Salesforce Personalization
---
# Interface Context

Provides APIs to handle data campaigns, track Item views and interactions, and track manual actions, all within a lifecycle-managed context such as [`Screen`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md).

```java
public interface Context
```

Typically used as [`Evergage.getScreenForActivity(android.app.Activity)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity), and if necessary, [`Evergage.getGlobalContext()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getglobalcontext).

## Method Summary

| Method                                                                                        | Modifier and Type | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [`addToCart(LineItem lineItem)`](#addtocart)                                                  | `void`            | Tracks that a line item is being added to the shopping cart.                                                                |
| [`comment(Item item)`](#comment)                                                              | `void`            | Tracks that an item was commented on.                                                                                       |
| [`favorite(Item item)`](#favorite)                                                            | `void`            | Tracks that an item was marked by the user as a favorite item.                                                              |
| [`isActive()`](#isactive)                                                                     | `boolean`         | If this context is currently active or not.                                                                                 |
| [`purchase(Order order)`](#purchase)                                                          | `void`            | Tracks that an order was purchased.                                                                                         |
| [`review(Item item)`](#review)                                                                | `void`            | Tracks that an item was reviewed, with no additional details.                                                               |
| [`review(Item item, Review reviewDetails)`](#reviewitem-item-review-reviewdetails)            | `void`            | Tracks that an item was reviewed, with the contents (optional) of the review.                                               |
| [`setCampaignHandler(CampaignHandler handler, java.lang.String target)`](#setcampaignhandler) | `void`            | To optionally support custom 'Data' campaigns, register a campaign handler for the user-defined target within this context. |
| [`share(Item item)`](#share)                                                                  | `void`            | Tracks that an item was shared, for instance by email or on a social network.                                               |
| [`trackAction(java.lang.String action)`](#trackaction)                                        | `void`            | Sends an event to Personalization describing an action to track.                                                            |
| [`trackClickthrough(Campaign campaign)`](#trackclickthrough)                                  | `void`            | Tracks a clickthrough for the provided campaign.                                                                            |
| [`trackDismissal(Campaign campaign)`](#trackdismissal)                                        | `void`            | Tracks a dismissal for the provided campaign.                                                                               |
| [`trackImpression(Campaign campaign)`](#trackimpression)                                      | `void`            | Tracks an impression for the provided campaign.                                                                             |
| [`viewCategory(Category category)`](#viewcategory)                                            | `void`            | Tracks that a category is being viewed.                                                                                     |
| [`viewItem(Item item)`](#viewitem)                                                            | `void`            | Tracks that an item is being viewed.                                                                                        |
| [`viewItemDetail(Item item)`](#viewitemdetail)                                                | `void`            | Tracks that the details of an item are being viewed, such as other product images or a specifications tab.                  |
| [`viewTag(Tag tag)`](#viewtag)                                                                | `void`            | Tracks that a tag is being viewed.                                                                                          |

### isActive

```java
boolean isActive()
```

If this context is currently active or not.

A typical Screen context is active when [`Screen.isRunning()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.md#isrunning) and the app and user are active.

Besides some initial setup just before becoming visible (`setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`, `viewItem(com.evergage.android.promote.Item)` etc), activity generally occurs while a context is active. Context activity, in addition to app state and user idleness, can affect campaign delivery. For more information, see [`setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](#setcampaignhandler).

**Returns**

`true`, if this context is currently active.

### setCampaignHandler

```java
void setCampaignHandler(@Nullable
                        CampaignHandler handler,
                        @NonNull
                        java.lang.String target)
```

To optionally support custom data campaigns, register a campaign handler for the user-defined target within this context. Can set a `null` handler for a target to clear.

The "target" is an user-defined string that uniquely identifies what the payload data represents and its purpose. See [`Campaign.getTarget()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md#gettarget).

While the context, app, and user is active, the handler may receive asynchronous callbacks (on the main thread) with campaigns for the target, in response to actions/events sent. The handler code should show/update the campaign to the user, when appropriate. For example code, see [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md).

Campaigns may be held for delivery while either:

- The context, app, or user is inactive
- No handler is found for the campaign's target within this context

For each context and target, only the most recent campaign will be held.

Lifecycle details:

- For an Activity, it is recommended to always call this method just before becoming visible, specifically `onStart()`.
- In order to prevent accidental leaks in the `CampaignHandler`, a Screen has a limited time to become visible, after which its handlers and held campaigns will be cleared.
- When a screen transitions to not visible `onStop()`, all handlers and held campaigns are cleared.

**Parameters:**

| Parameter | Description                                                                                                                                                                 |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `handler` | The campaign handler this context should use for the specified target.                                                                                                      |
| `target`  | A user-defined string that uniquely identifies what the payload data represents and its purpose. For more information, see [`Campaign.getTarget()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md#gettarget). |

**See Also**

- [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)
- [`Campaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.md)

### trackImpression

```java
void trackImpression(@NonNull
                     Campaign campaign)
```

Tracks an impression for the provided campaign. Call this method after showing the campaign to the user or if the campaign would be shown but the user is in the control group.

**Parameters:**

| Parameter  | Description                                             |
| ---------- | ------------------------------------------------------- |
| `campaign` | The campaign for which an impression should be tracked. |

**See Also**

- [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)

### trackClickthrough

```java
void trackClickthrough(Campaign campaign)
```

Tracks a clickthrough for the provided campaign.

**Parameters**

| Parameter  | Description                                              |
| ---------- | -------------------------------------------------------- |
| `campaign` | The campaign for which a clickthrough should be tracked. |

**See Also**

- [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md)

### trackDismissal

```java
void trackDismissal(@NonNull
                    Campaign campaign)
```

Tracks a dismissal for the provided campaign.

**Parameters**

| Parameter  | Description                                           |
| ---------- | ----------------------------------------------------- |
| `campaign` | The campaign for which a dismissal should be tracked. |

### viewItem

```java
void viewItem(@Nullable
              Item item)
```

Tracks that an item is being viewed.

Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the item is known at that time.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until `viewItem` or [`viewItemDetail(com.evergage.android.promote.Item)`](#viewitemdetail) are called again.

**Parameters**

| Parameter | Description            |
| --------- | ---------------------- |
| `item`    | The item being viewed. |

### viewItemDetail

```java
void viewItemDetail(@Nullable
                    Item item)
```

Tracks that the details of an item are being viewed, such as other product images or a specifications tab. Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the item is known at that time.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until this method or [`viewItem(com.evergage.android.promote.Item)`](#viewitem) are called again.

**Parameters**

| Parameter | Description                              |
| --------- | ---------------------------------------- |
| `item`    | The item whose details are being viewed. |

### viewCategory

```java
void viewCategory(@Nullable
                  Category category)
```

Tracks that a category is being viewed.

Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the category is known at that time.

**Parameters**

| Parameter  | Description                |
| ---------- | -------------------------- |
| `category` | The category being viewed. |

### viewTag

```java
void viewTag(@Nullable
             Tag tag)
```

Tracks that a tag is being viewed. Set `null` to indicate no longer viewing any item/category/tag.

For an Activity Screen, it is recommended to call this method within `onStart()` or `onResume()` before `super.onResume()`, if the tag is known at that time.

**Parameters**

| Parameter | Description           |
| --------- | --------------------- |
| `tag`     | The tag being viewed. |

### addToCart

```java
void addToCart(@NonNull
               LineItem lineItem)
```

Tracks that a line item is being added to the shopping cart.

**Parameters**

| Parameter  | Description                |
| ---------- | -------------------------- |
| `lineItem` | The line item being added. |

### purchase

```java
void purchase(@NonNull
              Order order)
```

Tracks that an order was purchased. If the order contains no `lineItems`, the lineItems currently in the cart will be used. If `orderId` is set and multiple purchase events are received for the same `orderId`, only the first will be used (all others will be ignored.)

**Parameters**

| Parameter | Description                   |
| --------- | ----------------------------- |
| `order`   | The order that was purchased. |

### review

```java
void review(@NonNull
            Item item)
```

Tracks that an item was reviewed, with no additional details. Equivalent of calling [`review(Item, Review)`](#reviewitem-item-review-reviewdetails) with null for the optional review details.

**Parameters**

| Parameter | Description                 |
| --------- | --------------------------- |
| `item`    | The item that was reviewed. |

### review(Item item, Review reviewDetails)

```java
void review(@NonNull
            Item item,
            @Nullable
            Review reviewDetails)
```

Tracks that an item was reviewed, with the contents (optional) of the review.

**Parameters**

| Parameter       | Description                                              |
| --------------- | -------------------------------------------------------- |
| `item`          | The item that was reviewed.                              |
| `reviewDetails` | The optional contents of the review, such as the rating. |

### share

```java
void share(@NonNull
           Item item)
```

Tracks that an item was shared, for instance by email or on a social network.

**Parameters**

| Parameter | Description               |
| --------- | ------------------------- |
| `item`    | The item that was shared. |

### comment

```java
void comment(@NonNull
             Item item)
```

Tracks that an item was commented on. For instance, an article or blog might accept comments.

**Parameters**

| Parameter | Description                     |
| --------- | ------------------------------- |
| `item`    | The item that was commented on. |

### favorite

```java
void favorite(@NonNull
              Item item)
```

Tracks that an item was marked by the user as a favorite item. This is an explicit action taken by the user (often indicated by a single star).

**Parameters**

| Parameter | Description                           |
| --------- | ------------------------------------- |
| `item`    | The item that was marked as favorite. |

### trackAction

```java
void trackAction(@NonNull
                 java.lang.String action)
```

Sends an event to Personalization describing an action to track. When considering the action name, remember that datasets encompass multiple platforms and apps. The name can match a corresponding action/behavior from another platform/app. A campaign can use a source rule to be limited to a specific source or set of sources. For information on recommended rules, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md).

Actions sent from this context (including Item APIs) can potentially receive a campaign in response, delivered to a handler via [`setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](#setcampaignhandler).

**Parameters**

| Parameter | Description                                |
| --------- | ------------------------------------------ |
| `action`  | A short string that identifies the action. |
