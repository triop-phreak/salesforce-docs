---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3548bb9ae9268113816218d39697d96a3551bb04da043b365c624c03c6182e84
title: EVGContext Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/api-reference/EVGContext.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGContext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf06806a3143d1cb13f263a04a891a0257f07ac5fc0d510ee05c0e0abc424f7f
products:
  - Salesforce Personalization
---
# EVGContext Class Reference

| Inherits from | Declared in    |
| ------------- | -------------- |
| `NSObject`    | `EVGContext.h` |

## Overview

Provides APIs to handle data campaigns, track item views and activity, and track manual actions, all within a lifecycle-managed context such as `EVGScreen`.

Typically used as [`[UIViewController(Evergage) evergageScreen]`](UIViewController-Evergage.md#evergagescreen) and, if necessary, [`[Evergage globalContext]`](Evergage.md#tracking-non-screen-actions).

## Lifecycle

### isActive:

If this context is currently active or not.

```c
@property (nonatomic, readonly) BOOL isActive
```

**Availability**

1.2.0

**Discussion**

A typical `EVGScreen` context is active when the screen is visible and the app is not backgrounded.

Besides some initial setup just before becoming visible or active ([`setCampaignHandler:forTarget:`](#setcampaignhandlerfortarget), [`viewItem:`](#viewitem) etc), activity generally occurs while a context is active.

Context activity, in addition to app state and user idleness, can affect campaign delivery. For more information, see [`setCampaignHandler:forTarget:`](#setcampaignhandlerfortarget).

## Campaigns and Stats

### setCampaignHandler:forTarget:

To optionally support custom data campaigns, register a campaign handler for the app-defined target within this context. Can set `nil` to clear.

```c
- (void)setCampaignHandler:(nullable EVGCampaignHandler)handler forTarget:(nonnull NSString *)target
```

**Parameters**

| Parameter | Description                                                                                                                                                                                |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `handler` | The campaign handler this context should use for the specified target.                                                                                                                     |
| `target`  | App-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For more information, see [`[EVGCampaign target]`](EVGCampaign.md#target). |

**Discussion**

Campaigns can potentially be received in response to actions (see [`trackAction:`](#trackaction)) and item interactions (see [`viewItem:`](#viewitem)) tracked on this context.

The target is an app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For more information, see [`[EVGCampaign target]`](EVGCampaign.md#target).

While the context, app, and user is active, the handler may receive asynchronous callbacks (on the main thread) with campaigns for the target, in response to actions/events sent. The handler code should show/update the campaign to the user, when appropriate, and follow best practices using weak references. For example code, see [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md).

Campaigns may be held for delivery while either:

- The context, app, or user is inactive
- No handler is found for the campaign’s target within this context

For each context and target, only the most recent campaign will be held.

Lifecycle details for an `EVGScreen` based context:

- We recommend to always call this method just before becoming visible, specifically `UIViewController viewWillAppear:`.
- In order to prevent accidental leaks in the handler block (see weak references in [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md) example code to prevent this), a screen has a limited time to become visible, after which its handlers and held campaigns will be cleared.
- When a screen transitions to not visible (`viewWillDisappear:`), all handlers and held campaigns are cleared.
  These limitations and automatic cleanup do not apply to [`[Evergage globalContext]`](Evergage.md#globalcontext).

**See Also**

- [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md)
- [`EVGCampaign`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaign.md)

### trackImpression:

Tracks an impression for the provided campaign. Call this method after showing the campaign to the user or after the campaign would be shown but the user is in the control group. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md).

```c
- (void)trackImpression:(nonnull EVGCampaign *)campaign
```

**Parameters**

| Parameter  | Description                                             |
| ---------- | ------------------------------------------------------- |
| `campaign` | The campaign for which an impression should be tracked. |

**See Also**

- [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md)

### trackDismissal:

Tracks a dismissal for the provided campaign. Call this method after showing the campaign to the user and the user dismissed the campaign. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md).

```c
- (void)trackDismissal:(nonnull EVGCampaign *)campaign
```

**Parameters**

| Parameter  | Description                                           |
| ---------- | ----------------------------------------------------- |
| `campaign` | The campaign for which a dismissal should be tracked. |

**See Also**

- [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md)

### trackClickthrough:

Tracks a clickthrough for the provided data campaign. Call this method after showing the campaign to the user and the user clicked campaign content. For more information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md) and [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md).

```c
- (void)trackClickthrough:(nonnull EVGCampaign *)campaign
```

**Parameters**

| Parameter  | Description                                              |
| ---------- | -------------------------------------------------------- |
| `campaign` | The campaign for which a clickthrough should be tracked. |

**See Also**

- [`EVGCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCampaignHandler.md)

### trackClickthrough:actionIdentifier:

You do not normally need to call this method. It tracks a click on custom UI you chose to render from a notification received in the foreground.

```c
- (void)trackClickthrough:(nonnull NSDictionary *)notification actionIdentifier:(nullable NSString *)actionIdentifier
```

**Parameters**

| Parameter          | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `notification`     | The notification/userInfo as received from iOS.       |
| `actionIdentifier` | The `actionIdentifier` from the notification, if any. |

**Availability**

1.3.0

**Discussion**

Personalization automatically tracks clicks on push notifications. However, when the notification is received while the app is in the foreground, the notification is not automatically shown to the user. If you are using `UNUserNotificationDelegate`, you have some options with `userNotificationCenter:willPresentNotification:withCompletionHandler`:

- If you don’t show anything to the user, there is no click to track.
- If you show the notification with `UNNotificationPresentationOptionAlert`, Personalization will automatically track any user click.
- If you don’t show the notification, but instead render some other UI based on the notification, and want to track user clicks, call this method when the user clicks on the associated UI.

**See Also**

- [`[EVGClientConfigurationBuilder usePushNotifications]`](EVGClientConfigurationBuilder.md#usepushnotifications)
- [`Evergage(Swizzling)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/Evergage-Swizzling.md)

## Tracking Item Views

### viewItem:

Tracks that an item is being viewed. Set `nil` to indicate no longer viewing any item/category/tag.

```c
- (void)viewItem:(nullable EVGItem *)item
```

**Parameters**

| Parameter | Description            |
| --------- | ---------------------- |
| `item`    | The item being viewed. |

**Discussion**

Recommended to call just before `visible`, `viewWillAppear` for a view controller.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until this method or [`viewItemDetail:`](#viewitemdetail) are called again.

**See Also**

- [`viewItem:actionName:`](#viewitemactionname)

### viewItem:actionName:

Same as `viewItem:` but with a different action name to distinguish this View Item.

```c
- (void)viewItem:(nullable EVGItem *)item actionName:(nullable NSString *)actionName
```

**Parameters**

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `item`       | The item being viewed.          |
| `actionName` | Optional different action name. |

**Availability**

1.3.0

**Discussion**

Only tracks an action if item is non-null.

### viewItemDetail:

Tracks that the details of an item are being viewed, such as viewing other product images or a specifications tab. Set nil to indicate no longer viewing any item/category/tag.

```c
- (void)viewItemDetail:(nullable EVGItem *)item
```

**Parameters**

| Parameter | Description                              |
| --------- | ---------------------------------------- |
| `item`    | The item whose details are being viewed. |

**Discussion**

Recommended to call just before `visible`, `viewWillAppear` for a view controller.

Personalization will automatically track the time spent viewing the item while the context, app, and user is active. The item will remain the one viewed until this method or viewItem: are called again.

**See Also**

- [`viewItemDetail:actionName:`](#viewitemdetailactionname)

### viewItemDetail:actionName:

Same as `viewItemDetail:` but with a different action name to distinguish this View Item Detail.

```c
- (void)viewItemDetail:(nullable EVGItem *)item actionName:(nullable NSString *)actionName
```

**Parameters**

| Parameter    | Description                              |
| ------------ | ---------------------------------------- |
| `item`       | The item whose details are being viewed. |
| `actionName` | Optional different action name.          |

**Availability**

1.3.0

**Discussion**

Only tracks an action if item is non-null.

### viewCategory:

Tracks that a category is being viewed. Set nil to indicate no longer viewing any item/category/tag.

```c
- (void)viewCategory:(nullable EVGCategory *)category
```

**Parameters**

| Parameter  | Description                |
| ---------- | -------------------------- |
| `category` | The category being viewed. |

**Discussion**

Recommended to call just before `visible`, `viewWillAppear` for a view controller.

See Also

- [`viewCategory:actionName:`](#viewcategoryactionname)

### viewCategory:actionName:

Same as viewCategory: but with a different action name to distinguish this View Category.

```c
- (void)viewCategory:(nullable EVGCategory *)category actionName:(nullable NSString *)actionName
```

**Parameters**

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `category`   | The category being viewed.      |
| `actionName` | Optional different action name. |

**Availability**

1.3.0

**Discussion**

Only tracks an action if category is non-null.

### viewTag:

Tracks that a tag is being viewed. Set `nil` to indicate no longer viewing any item/category/tag.

```c
- (void)viewTag:(nullable EVGTag *)tag
```

| Parameter | Description           |
| --------- | --------------------- |
| `tag`     | The tag being viewed. |

**Discussion**

Recommended to call just before `visible`, `viewWillAppear` for a view controller.

**See Also**

- [`viewTag:actionName:`](#viewtagactionname)

### viewTag:actionName:

Same as `viewTag:` but with a different action name to distinguish this View Tag.

```c
- (void)viewTag:(nullable EVGTag *)tag actionName:(nullable NSString *)actionName
```

| Parameter    | Description                     |
| ------------ | ------------------------------- |
| `tag`        | The tag being viewed.           |
| `actionName` | Optional different action name. |

**Availability**

1.3.0

**Discussion**

Only tracks an action if tag is non-null.

## Tracking Item Activity

### addToCart:

Tracks that a line item is being added to the shopping cart.

```c
- (void)addToCart:(nonnull EVGLineItem *)lineItem
```

| Parameter  | Description                                                                                                                                                                                                                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `lineItem` | The line item being added. The [`[EVGLineItem item]`](../item-references/EVGLineItem.md#item) must be an [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/item-references/EVGProduct.md) with [`[EVGProduct price]`](../item-references/EVGProduct.md#price) set. If the product has no price, the SDK drops the line item, logs an error, and doesn't send the event. |

### removeFromCart:

Tracks that a line item is being removed from the shopping cart. The [`[EVGLineItem item]`](../item-references/EVGLineItem.md#item) must be an [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/item-references/EVGProduct.md) with [`[EVGProduct price]`](../item-references/EVGProduct.md#price) set. If the product has no price, the SDK drops the line item, logs an error, and doesn't send the event.

```c
- (void)removeFromCart:(nonnull EVGLineItem *)lineItem
```

| Parameter  | Description                  |
| ---------- | ---------------------------- |
| `lineItem` | The line item being removed. |

**Availability**

1.4.0

### viewCart:

Tracks an entire shopping cart, which will update/replace the entire state of the mirrored cart in Personalization.

```c
- (void)viewCart:(nonnull EVGOrder *)order
```

| Parameter | Description                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `order`   | The entire cart being viewed. Each [`[EVGLineItem item]`](../item-references/EVGLineItem.md#item) must be an [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/item-references/EVGProduct.md) with [`[EVGProduct price]`](../item-references/EVGProduct.md#price) set. The SDK drops any line item whose product has no price and logs an error. The SDK still sends the event with the remaining line items. If all line items are dropped, the SDK doesn't send the event. |

**Discussion**

A cart can be considered an "open" order. Most carts will not have an `orderId`, and so the field can be left un-set.

### purchase:

Tracks that an order was purchased.

```c
- (void)purchase:(nonnull EVGOrder *)order
```

| Parameter | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `order`   | The order that was purchased. Each [`[EVGLineItem item]`](../item-references/EVGLineItem.md#item) must be an [`EVGProduct`](https://developer.salesforce.com/docs/marketing/personalization/references/item-references/EVGProduct.md) with [`[EVGProduct price]`](../item-references/EVGProduct.md#price) set. The SDK drops any line item whose product has no price and logs an error. The SDK still sends the event with the remaining line items. If all line items are dropped, the SDK doesn't send the event. Revenue-only orders, which have no line items, aren't affected. |

**Discussion**

If the order contains no `lineItems`, the `lineItems` currently in the cart will be used. If `orderId` is set and multiple purchase events are received for the same `orderId`, all but the first will be ignored.

### review:

Tracks that an item was reviewed.

```c
- (void)review:(nonnull EVGItem *)item
```

| Parameter | Description                 |
| --------- | --------------------------- |
| `item`    | The item that was reviewed. |

### review:reviewDetails:

Tracks that an item was reviewed, as well as the optional details of the review.

```c
- (void)review:(nonnull EVGItem *)item reviewDetails:(nullable EVGReview *)reviewDetails
```

| Parameter       | Description                                             |
| --------------- | ------------------------------------------------------- |
| `item`          | The item that was reviewed.                             |
| `reviewDetails` | The optional details of the review, such as the rating. |

### share:

Tracks that an item was shared, for instance by email or on a social network.

```c
- (void)share:(nonnull EVGItem *)item
```

| Parameter | Description               |
| --------- | ------------------------- |
| `item`    | The item that was shared. |

### comment:

Tracks that an item was commented on. For instance, an article or blog might accept comments.

```c
- (void)comment:(nonnull EVGItem *)item
```

| Parameter | Description                     |
| --------- | ------------------------------- |
| `item`    | The item that was commented on. |

### favorite:

Tracks that an item was marked by the user as a favorite item. This is an explicit action taken by the user (often indicated by a single star).

```c
- (void)favorite:(nonnull EVGItem *)item
```

| Parameter | Description                           |
| --------- | ------------------------------------- |
| `item`    | The item that was marked as favorite. |

## Manually Tracking Actions

### trackAction:

Sends an event to Personalization describing an action to track.

```c
- (void)trackAction:(nonnull NSString *)action
```

| Parameter | Description                                |
| --------- | ------------------------------------------ |
| `action`  | A short string that identifies the action. |

**Discussion**

When considering the action name, remember that datasets encompass multiple platforms and apps. The name can match a corresponding action/behavior from another platform/app. A campaign can use a source rule to be limited to a specific source or set of sources. For recommended rules, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md).
