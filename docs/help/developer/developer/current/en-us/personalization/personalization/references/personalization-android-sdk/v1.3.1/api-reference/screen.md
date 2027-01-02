---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aafa1e8cc46881cb76262a3b85a0691425605f5aa3a49476ac3768671d84eee
title: Interface Screen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.1/api-reference/screen.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/screen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6916afaa4c760d0ce06f00c8bcc4db103d34b52d7956bc8a13997da014589d8
products:
  - Salesforce Personalization
---
# Interface Screen

```typescript
public interface Screen
extends Context
```

A [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) associated with an `Activity` for tracking and personalization, when an app can use an `Activity` for each screen or page of the app. You can retrieve a screen associated with an `Activity` via [`Evergage.getScreenForActivity(Activity)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity).

For non-ignorable activities, the `Screen` is created during `super.onCreate()` and destroyed during `super.onDestroy()`.

For information on APIs to track item views, interactions, manual actions, and handle data campaigns, see [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md).

If your app cannot use an `Activity` for each of it's screens or pages, see [`Evergage.getGlobalContext()`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getglobalcontext)

## Method Summary

| Method                      | Modifier and Type | Description                                                        |
| --------------------------- | ----------------- | ------------------------------------------------------------------ |
| [`isRunning()`](#isrunning) | Boolean           | If the screen is running (typically foreground/foremost Activity). |

### isRunning

```java
boolean isRunning()
```

If the screen is running (typically foreground/foremost Activity). Personalization automatically updates this state based on the eligible activity's `super.onResume()` and `super.onPause()`.

**Returns:**

`true`, if the screen is running.
