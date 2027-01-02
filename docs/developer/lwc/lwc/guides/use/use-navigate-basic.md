---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a4f3e6f29c8a11872e60c3fbb1c7121c29e692fcfa7f902cc2d23bd17827db
title: Basic Navigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-navigate-basic.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167f586a7070a70b4fc346be224617feb95beb7e7ea7284e54dd0ba6fcb0f7e9
products:
  - Salesforce Platform
---
# Basic Navigation

In Lightning Experience and the Salesforce mobile app, each page corresponds to a `PageReference` JavaScript object. A [`PageReference`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md) is a JavaScript object that describes the page type, its attributes, and the state of the page. Using a `PageReference` insulates your component from future changes to URL formats. It also allows your component to be used in multiple applications, each of which can use different URL formats.

Use the following resources to simplify navigation across your apps. URLs for components using these resources are case-sensitive.

- The `lightning/navigation` module

  - : Use the navigation service, `lightning/navigation`, to navigate to many different page types, like records, list views, and objects. Also use the navigation service to open files.

- The `lightning__UrlAddressable` target

  - : To generate a URL for a component so you can navigate directly to it, add the [`lightning__UrlAddressable` target](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-url-addressable.md) to the component's `.js-meta.xml` configuration file. You can navigate to the component using `lightning/navigation` with the `standard__component` page reference type.

## `PageReference` Properties

`PageReference` supports the following properties.

| `PageReference` Property | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Required |
| ------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `type`                   | String | To navigate in Lightning Experience, Experience Builder sites, or the Salesforce mobile app, define a `PageReference` object. The `PageReference` type generates a unique URL format and defines attributes that apply to all pages of that type. For Experience Builder sites, depending on the page type, the `PageReference` property requirements can differ between LWR sites and Aura sites. See [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md). | Yes      |
| `attributes`             | Object | Map of name-value pairs that determine the target page. The page type defines the set of possible attribute names and their respective value types.                                                                                                                                                                                                                                                                                                                          | Yes      |
| `state`                  | Object | Set of key-value pairs with string keys and string values. These parameters conditionally customize content within a given page. Some page reference types support a standard set of `state` properties. You can also pass non-standard properties into `state` as long as they are namespaced.                                                                                                                                                                              | No       |

The navigation service adds two APIs to your component's class. Since these APIs are methods on the class, invoke them from `this`.

- `[NavigationMixin.Navigate](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference, [replace])`

  A component calls `this[NavigationMixin.Navigate]` to navigate to another page in the application.

- `[NavigationMixin.GenerateUrl](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference)`

  A component calls `this[NavigationMixin.GenerateUrl]` to get a `promise` that resolves to the resulting URL. The component can use the URL in the `href` attribute of an anchor. It can also use the URL to open a new window using the `window.open({url})` browser API.

## Use the Navigation Service

1.  In the component’s JavaScript class, import the `NavigationMixin` function from the [`lightning/navigation`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-navigation) module.

    ```javascript
    import { NavigationMixin } from "lightning/navigation";
    ```

2.  Apply the `NavigationMixin` function to your component’s base class.

    ```javascript
    export default class MyCustomElement extends NavigationMixin(LightningElement) {}
    ```

3.  Create a plain JavaScript [`PageReference`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md) object that defines the page.
4.  To dispatch the navigation request, call the navigation service’s `[NavigationMixin.Navigate](https://developer.salesforce.com/docs/platform/lwc/guide/pageReference, [replace])` function. If `replace` is set to `true`, the `pageReference` replaces the existing entry in the browser history so the user doesn’t have to press the back button twice. The default value is `false`.

    ```javascript
    navigateNext() {
           this[NavigationMixin.Navigate]({
               type: 'standard__navItemPage',
               attributes: {
                   apiName: this.tabName,
               },
           });
       }
    ```

## Example: Navigate to Account Home

This example shows a link to the account home page. When a user clicks the link, the `click` event handler, `handleClick`, calls the navigation service’s `Navigate` method, which loads the account home page. The account home URL is also available in the anchor tag, which allows users to copy the link or open it in a new window.


```html
<!-- navigationLinkExample.html -->
<template>
  <div>
    <a href={url} onclick={handleClick}>Account Home</a>
  </div>
</template>
```

In the component’s JavaScript file, import the navigation service.

To navigate to the account home page and to generate its URL, the navigation service uses a `PageReference` object. The `PageReference` object, `accountHomePageRef`, is defined in the `connectedCallback()` lifecycle hook when the component is inserted into the DOM. The navigation service stores the account home URL in the `url` property, which is used in the template.

The `handleClick` event handler is also defined in the component’s JavaScript class, and navigates to the page reference, `accountHomePageRef`.

```javascript
// navigationLinkExample.js
import { LightningElement, wire } from "lwc";
import { NavigationMixin } from "lightning/navigation";

export default class NavigationLinkExample extends NavigationMixin(LightningElement) {
  url;

  connectedCallback() {
    // Store the PageReference in a variable to use in handleClick.
    // This is a plain Javascript object that conforms to the
    // PageReference type by including 'type' and 'attributes' properties.
    // The 'state' property is optional.
    this.accountHomePageRef = {
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Account",
        actionName: "home",
      },
    };
    this[NavigationMixin.GenerateUrl](this.accountHomePageRef).then((url) => (this.url = url));
  }

  handleClick(evt) {
    // Stop the event's default behavior.
    // Stop the event from bubbling up in the DOM.
    evt.preventDefault();
    evt.stopPropagation();
    // Navigate to the Account Home page.
    this[NavigationMixin.Navigate](this.accountHomePageRef);
  }
}
```

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has navigation service examples. Look for components that start with `navTo`, such as [navToHome](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/navToHome).

**See Also**

- [PageReference Types](https://developer.salesforce.com/docs/platform/lwc/reference/reference-page-reference-type.md)
- [Navigate to a URL-Addressable Component](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-url-addressable.md)
- [Quick Action Navigation](https://developer.salesforce.com/docs/platform/lwc/guide/use-navigate-quick-action.md)
- [Test the Navigation Service](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md#test-the-navigation-service)
