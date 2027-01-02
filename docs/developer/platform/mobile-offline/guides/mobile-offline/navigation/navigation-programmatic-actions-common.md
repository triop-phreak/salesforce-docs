---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae3804620a058267f1cb87ce0bccc08a8c583931d65d8940d1a4357a4d60f5c1
title: Common Navigation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/navigation/navigation-programmatic-actions-common.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/navigation-programmatic-actions-common.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 626ff5073018591eb68c6aafd85a013e9b341f22489b467475f8c642a0abaa65
products:
  - Mobile App
---

# Common Navigation Actions

These common navigation actions aren’t specific to Salesforce. Depending on your situation, use the LWC navigation service, or in some special cases use standard JavaScript code techniques.

**important:** Differences between desktop and mobile, and between different mobile applications, can affect the behavior of these common navigation actions. Test your navigation thoroughly, on every platform and device onto which you plan to deploy your components.

## Open an Arbitrary URL

Navigate to another web page or URL. The equivalent of clicking a link, or entering a URL into the browser location field.

Don’t use `window.open()` to open or navigate to a new URL. Instead, use the navigation service to navigate to the URL using a web page PageReference.

```javascript
import { NavigationMixin } from "lightning/navigation";
// ...

  navigateToDsc() {
    this[NavigationMixin.Navigate]({
      type: "standard__webPage",
      attributes: {
        "url": "https://developer.salesforce.com"
      },
    });
  }
```

In addition to standard URLs, you can use the navigation service to open other apps or features. See [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html) and the deep link documentation for your mobile apps for additional details on the kinds and format of special URL types.

## Close a Modal Quick Action Panel

Close a modal panel opened by a quick action, usually to dismiss or cancel the action.

When used to close or cancel a quick action, this is a special case of the Go Back navigation action. As a result, it’s tempting to use the built-in `window.history.back()` JavaScript function. This works in some, but not all, contexts.

The correct approach in Lightning Web Components is to fire the `CloseActionScreenEvent` event, and let the framework take care of closing the panel, disposing of framework resources, and so on. For example:

```javascript
import { CloseActionScreenEvent } from "lightning/actions";
// ...

  handleCancelClick(clickEvent) {
    // Close the modal window
    this.dispatchEvent(new CloseActionScreenEvent());
  }
```

Not all Salesforce mobile apps support the `CloseActionScreenEvent` event. For those mobile apps, use `window.history.back()` as a work-around.

## Go Back

Navigate back to the previous page, the equivalent of clicking the browser Back button.

This navigation action is so common, it’s built into all browsers. As a result, it generally doesn’t have on screen user interface elements in most web apps. However, Salesforce mobile apps don’t have a Back button in the standard user interface. If you want to provide a button or other UI element to navigate backwards, you’ll need to build it yourself.

The standard method for doing so is to use the `window.history.back()` JavaScript function that’s available in most browser containers. This function depends on the history mechanism built into the browser, or the web view of a mobile app, where it requires explicit support. As a result, `window.history.back()` can behave differently across different browsers and mobile apps. It’s not supported on all Salesforce mobile apps.

**See Also**

- [_Lightning Web Components Developer Guide:_ PageReference Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-page-reference-type.html)
- [_Salesforce Help:_ Configure Deep Linking for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes.htm&type=5)
- [_Field Service Developer Guide:_ Deep Linking Schema for the Field Service Mobile App](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_deep_linking_schema.htm)
