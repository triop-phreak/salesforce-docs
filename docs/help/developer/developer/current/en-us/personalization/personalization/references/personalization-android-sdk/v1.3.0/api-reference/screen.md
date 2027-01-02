---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 068185b8d817e44b0254bd5cacc00d4b725094ba54faed9ba5ebef8f3d04d011
title: Interface Screen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/api-reference/screen.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3efa864008e31b4f48cef4bf70d8b592af6ff6b5245182b4ffd73ddb64b65305
products:
  - Salesforce Personalization
---
# Interface Screen

```typescript
public interface Screen
extends Context
```

A "screen" of the app, and the context for its associated user activity.

Typically the app's Activity classes define the app's screens. An Activity's associated screen can be retrieved via [`Evergage.getScreenForActivity(Activity)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity).

For information on APIs to track item views, interactions, manual actions, and handle data campaigns, see [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md).

**note:** To enable a non-activity "screen", contact the Marketing Cloud Personalization support team.

## Method Summary

| Method                      | Modifier and Type | Description                                                          |
| --------------------------- | ----------------- | -------------------------------------------------------------------- |
| [`isRunning()`](#isrunning) | `boolean`         | If the screen is running (typically foreground/front-most Activity). |

Methods inherited from interface [`com.evergage.android.Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md):

- [`addToCart`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#addtocart)
- [`comment`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#comment)
- [`favorite`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#favorite)
- [`isActive()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#isactive)
- [`purchase`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#purchase)
- [`review`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#review)
- [`review(Item)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#review(item-review)>)
- [`setCampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler)
- [`share`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#share)
- [`trackAction`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackaction)
- [`trackClickthrough`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackclickthrough)
- [`trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#trackclickthrough(intent)>)
- [`trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#trackclickthrough(map)>)
- [`trackDismissal`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackdismissal)
- [`trackImpression`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackimpression)
- [`viewCategory`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#viewcategory)
- [`viewCategory(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#viewcategory(category-string)>)
- [`viewItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#viewitem)
- [`viewItem(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#viewitem(item-string)>)
- [`viewItemDetail`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#viewitemdetail)
- [`viewItemDetail(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#viewitemdetail(item-string)>)
- [`viewTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#viewtag)
- [`viewTag(String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Ccontext.md#viewtag(tag-string)>)

### isRunning

```java
boolean isRunning()
```

If the screen is running (typically foreground/front-most Activity). Personalization automatically updates this state based on the eligible activity's `super.onResume()` and `super.onPause()`.

**Returns:**

`true`, if the screen is running.
