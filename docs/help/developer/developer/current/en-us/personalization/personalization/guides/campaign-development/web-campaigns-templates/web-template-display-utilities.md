---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 709293cc1b3123d04ff63a1e740d74cf4c3966cb22a257b6d49f792310492939
title: Web Template Display Utilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/web-campaigns-templates/web-template-display-utilities.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/web-template-display-utilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a055c255e391ffdaaa440b886ccc91c2e3e6a8efc973d4a0f43f2e93027fc7c
products:
  - Salesforce Personalization
---
# Web Template Display Utilities

DisplayUtils is a versatile set of utility functions primarily designed to support Single Page Applications (SPAs). However, these functions are not limited to SPAs and can be utilized on any type of webpage. DisplayUtils offers various APIs that enable tracking of page behavior, including detecting page exit intention, monitoring page inactivity, tracking page scroll, observing visible and loaded elements, and more.

The following code sample showcases the methods available in DisplayUtils.

```typescript
type UnbindFunction = () => any;

interface Bindings {
  [id: string]: UnbindFunction;
}

interface BaseMethods {
  pageElementVisible(selector: string, percentage: number): Promise<IntersectionObserverEntry>;
  pageExit(delay?: number): Promise<Event>;
  pageInactive(ms: number): Promise<Event>;
  pageScroll(percentage: number): Promise<Event>;
  pageElementLoaded(targetSelector: string, observerSelector?: string): Promise<Element>;
}

interface BindingMethods {
  bind(id: string): BaseMethods;
  unbind(id): void;
  getBindings(): Bindings;
  clearBindings(): void;
}
```

---

## Binding Elements to `BaseMethods`

With DisplayUtils, you can use the `bind` function to link elements to `BaseMethods` using a specified ID, allowing for convenient removal of associated listeners or observers with the same ID in the future.

```typescript
bind(id: string): BaseMethods
```

- If the `bind()` function is used alone, it generates IDs based on function name and selector.
- If no `bind()` function is used, it generates a random ID.
- When rebinding with the same ID, the previous binding gets unbound, and the new unbind method gets set to the ID.

Here are some examples of how to use the `bind()` function in the `SalesforceInterections` and `Evergage` SDK namespaces.

```
// Examples:
// binded id is "id"
SalesforceInteractions.DisplayUtils.bind("id")
  .pageElementVisible("selector")
  .then(function (entry) {
    console.log("At least 1px of target in view.");
  });
// binded id is "<pageElementVisible>selector"
SalesforceInteractions.DisplayUtils.bind()
  .pageElementVisible("selector")
  .then(function (entry) {
    console.log("At least 1px of target in view.");
  });
// binded id is "nmelsbd6pq"(random)
SalesforceInteractions.DisplayUtils.pageElementVisible("selector").then(function (entry) {
  console.log("At least 1px of target in view.");
});
```

```
// Examples:
// binded id is "id"
Evergage.DisplayUtils.bind("id")
  .pageElementVisible("selector")
  .then(function (entry) {
    console.log("At least 1px of target in view.");
  });
// binded id is "<pageElementVisible>selector"
Evergage.DisplayUtils.bind()
  .pageElementVisible("selector")
  .then(function (entry) {
    console.log("At least 1px of target in view.");
  });
// binded id is "nmelsbd6pq"(random)
Evergage.DisplayUtils.pageElementVisible("selector").then(function (entry) {
  console.log("At least 1px of target in view.");
});
```

---

## Unbinding Elements

The `unbind()` function enables you to cancel listeners or observers associated with the specified ID.

```typescript
unbind(id): void
```

To remove all associated listeners or observers, call the `unbind()` function with the same ID that was used when binding the element to `BaseMethods`. Here are some examples of how to use the `unbind()` function in the `SalesforceInteractions`and`Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.unbind("id");
```

```
// Examples:
Evergage.DisplayUtils.unbind("id");
```

---

## Retrieving Element Bindings

The `getBindings()` function enables you to retrieve all the bind IDs and their associated unbinding functions.

```typescript
getBindings(): Bindings
```

Here are some examples of how to use the `getBindings()` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.getBindings();
```

```
// Examples:
Evergage.DisplayUtils.getBindings();
```

---

## Removing Element Bindings

The `clearBindings()` function enables you to remove all known bindings by iterating through each known binding and unbinding them all.

```typescript
clearBindings(): void
```

Here are some examples of how to use the `clearBindings()` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.clearBindings();
```

```
// Examples:
Evergage.DisplayUtils.clearBindings();
```

---

## Determining Visibility of Page Elements

```typescript
pageElementVisible(selector: String, percentage: Number): Promise
```

The `pageElementVisible` function checks whether a page element specified by the CSS `selector` is visible in the viewport. When the specified element is visible, it returns a `Promise` that resolves with an `entry` object that contains data about the visible element.

By default, the `pageElementVisible` function triggers the resolve function when at least 1 pixel of the target element is visible. You can also specify a `percentage` of the target element that must be visible in the viewport for the resolve function to be triggered. The `pageElementVisible` function only triggers the resolve function one time.

The function throws an error with the message "**[pageElementVisible] Invalid arguments**" when:

- `selector` isn’t a string
- `percentage` isn’t a number
- `percentage` is less than zero
- `percentage` is greater than one

Here are some examples of how to use the `pageElementVisible` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.pageElementVisible("selector").then(function (entry) {
  console.log("At least 1px of target in view.");
});
SalesforceInteractions.DisplayUtils.pageElementVisible("selector", 0.5).then(function (entry) {
  console.log("At least 50% of target in view.");
});
```

```
// Examples:
Evergage.DisplayUtils.pageElementVisible("selector").then(function (entry) {
  console.log("At least 1px of target in view.");
});
Evergage.DisplayUtils.pageElementVisible("selector", 0.5).then(function (entry) {
  console.log("At least 50% of target in view.");
});
```

---

## Detecting Page Exit Intent

```typescript
pageExit(delay?: Number): Promise
```

The `pageExit` function enables you to detect a user's page exit intent by tracking when the cursor leaves the bounds of the body from the top of the page. Upon detection, this function triggers a resolve function with or without a specified delay. The `pageExit` function only triggers the resolve function one time.

This function accepts a `delay` parameter that you can use to specify the delay, in milliseconds, before the resolve function is triggered. The default value is o, which also means there’s no delay specified.

The `pageExit` function listens for the `mousemove` event to detect when the cursor leaves the bounds of the body from the top of the page. If it detects more mouse movement in the body within the delay period after leaving the window, it clears the exit intent detection delay, but doesn't remove the event listed.

**important:** Although Personalization web templates support displaying web campaigns on mobile devices, the `pageExit` function doesn't detect exit intent on mobile devices as it relies on listening for mouse move events on a page.

The function throws an error with the message "**[pageExit] Invalid arguments**" when:

- `delay` isn’t a number
- `delay` is less than 0

Here are some examples of how to use the `pageExit` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.pageExit(2000).then(function (event) {
  console.log("Exit Intent Detected - 2 second delay");
});

SalesforceInteractions.DisplayUtils.pageExit().then(function (event) {
  console.log("Exit Intent Detected - no delay");
});
```

```
// Examples:
Evergage.DisplayUtils.pageExit(2000).then(function (event) {
  console.log("Exit Intent Detected - 2 second delay");
});

Evergage.DisplayUtils.pageExit().then(function (event) {
  console.log("Exit Intent Detected - no delay");
});
```

---

## Detecting Page Inactivity

```typescript
pageInactive(ms: Number): Promise
```

The `pageInactive` function enables you to detect user inactivity on a page by triggering a resolve function after a specified period without any user activity. You can specify the time period in milliseconds using the `ms` parameter.

This function listens for `mousemove`, `click`, `scroll`, `keyup`, and `keydown` events. The detection of any of these events resets the inactivity timer and prevents the resolve function from triggering.

You can use the `pageInactive` function with either of the following methods:

- The `.then` method, which only triggers the resolve function one time
- The `.subscribe` method, which continues to trigger the resolve function upon detecting inactivity until the `event.disconnect` function is called.

The `event` parameter returns the last event that triggered the inactivity timer and can be of type `mousemove`, `click`, `scroll`, `keyup`, or `keydown`.

The function throws an error with the message "**[pageInactive] Invalid arguments**" when:

- `ms` isn’t a number
- `ms` is less than 0

Here are some examples of how to use the `pageInactive` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
var count = 0;
SalesforceInteractions.DisplayUtils.pageInactive(1000).subscribe(function (event) {
  if (count >= 3) {
    return event.disconnect();
  }
  console.log("inactive for 1 second");
  count++;
});

SalesforceInteractions.DisplayUtils.pageInactive(2000).then(function (event) {
  console.log("inactive for 2 seconds");
});
```

```
// Examples:
var count = 0;
Evergage.DisplayUtils.pageInactive(1000).subscribe(function (event) {
  if (count >= 3) {
    return event.disconnect();
  }
  console.log("inactive for 1 second");
  count++;
});

Evergage.DisplayUtils.pageInactive(2000).then(function (event) {
  console.log("inactive for 2 seconds");
});
```

---

## Tracking Page Scrolling

```typescript
pageScroll(percentage: Number): Promise
```

The `pageScroll` function enables you to trigger a resolve function when a user scrolls past a specified percentage of a page. You must specify the `percentage` parameter as a decimal value from 0 through 1. This function only triggers the resolve function one time.

**note:** Since the `pageScroll` function doesn’t detect the direction of scrolling, it triggers either when scrolling from top to bottom or bottom to top.

The `event` parameter returns the scroll event when a user scrolls past the specified percentage.

**important:** Be mindful when using the `pageScroll` function on pages with dynamic heights, as it can affect the percentage calculation.

The function throws an error with the message "**[pageScroll] Invalid arguments**" when:

- `percentage` isn’t a number
- `percentage` is less than 0
- `percentage` is greater than 1

Here are some examples of how to use the `pageScroll` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
SalesforceInteractions.DisplayUtils.pageScroll(0.5).then(function (event) {
  console.log("PageScroll has passed 50%");
});
```

```
// Examples:
Evergage.DisplayUtils.pageScroll(0.5).then(function (event) {
  console.log("PageScroll has passed 50%");
});
```

---

## Watching Page Elements Load

```typescript
pageElementLoaded(targetSelector: string, observerSelector?: string): Promise
```

The `pageElementLoaded` function triggers a resolve function when a target element loads on a page. This function triggers a resolve function only one time. The `element` parameter of the resolve function returns the target element that was loaded.

The `pageElementLoaded` function accepts the following two arguments:

- `targetSelector`: A string that specifies the target element to be watched. The `targetSelector` must be a non-empty string.
- `observerSelector` (optional): A string that specifies the element to watch for mutations. The `observerSelector` must be a non-empty string. If no `observerSelector` is specified, the `pageElementLoaded` function binds a listener to the `body` or `html` element and waits for the `targetSelector` to be added as a descendant.

**important:** Be mindful when using `observerSelector` as it can cause performance issues. Ensure that the `observerSelector` configured in the `pageElementLoaded` function is available on the page when running a campaign.

The `pageElementLoaded` function throws an error with the message "**[pageElementLoaded] Invalid arguments**" if the following conditions aren't met:

- `targetSelector` must be a non-empty string
- `observerSelector` (if specified) must be a non-empty string

**tip:** You can use a [Mutation Observer](https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver) to watch for added nodes.

Here are examples of using the `pageElementLoaded` function in the `SalesforceInteractions` and `Evergage` SDK namespaces.

```
// Examples:
setTimeout(function () {
  SalesforceInteractions.cashDom("body div").append("<div class='evg-element'></div>");
}, 1000);

SalesforceInteractions.DisplayUtils.pageElementLoaded(".evg-element").then(function (
  element,
) {
  console.log("Element is loaded | then");
});

SalesforceInteractions.DisplayUtils.pageElementLoaded(".evg-element", "body div").then(
  function (element) {
    console.log("Element is loaded | delegate");
  },
);
```

```
// Examples:
setTimeout(function () {
  Evergage.cashDom("body div").append("<div class='evg-element'></div>");
}, 1000);

Evergage.DisplayUtils.pageElementLoaded(".evg-element").then(function (element) {
  console.log("Element is loaded | then");
});

Evergage.DisplayUtils.pageElementLoaded(".evg-element", "body div").then(function (element) {
  console.log("Element is loaded | delegate");
});
```
