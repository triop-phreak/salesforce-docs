---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5c7cfd5d676cf7385b4fc03d990a3108e252daa723262ff4a02c4e19a7ec5f0
title: Use Components in Visualforce Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-visualforce.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-visualforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adae6d559527d1badc4c452d93bce9136dfad32f5ee7d055a89a33813c06e6da
products:
  - Salesforce Platform
---
# Use Components in Visualforce Pages

Implement new functionality with Lightning web components, and then add the components to existing Visualforce pages.

**important:** Lightning Components for Visualforce is based on Lightning Out (beta), a powerful and flexible feature that lets you embed Aura and Lightning web components into almost any web page. When used with Visualforce, some aspects of Lightning Out (beta) are simplified. For example, you don’t need to implement your own authentication or configure a connected app.

Otherwise, using Lightning Components for Visualforce is similar to using Lightning Out (beta). See [Use Components Outside Salesforce with Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out.md).

There are three steps to add a Lightning web component to a Visualforce page.

## Step 1: Add the Lightning Components for Visualforce JavaScript Library

Add `<apex:includeLightning/>` at the beginning of your Visualforce page. This component loads the JavaScript file that Lightning Components for Visualforce uses.

## Step 2: Create and Reference a Lightning Out (Beta) App

Create a Lightning Out (beta) app, a special type of standalone Aura app. Make the app globally accessible and extend `ltng:outApp`. Declare dependencies on any Lightning definitions, such as the components that your Lightning Out (beta) app uses.

**important:** The Lightning Components for Visualforce JavaScript library loads from the org that the Visualforce page is in, so your Lightning Out (beta) app must exist in the same org as the Visualforce page.

This example Lightning Out (beta) app uses the `<aura:dependency>` Aura tag to indicate that it uses the standard Lightning component, `lightning:button`.

```xml
<!--lwcvf.app-->
<aura:application access="GLOBAL" extends="ltng:outApp">
  <aura:dependency resource="lightning:button" />
</aura:application>
```

Add an `<aura:dependency>` tag for every Lightning web component that you use. Use the `<namespace:camelCaseComponentName>` naming convention to reference a custom Lightning web component.

**note:** Extending from `ltng:outApp` adds Salesforce Lightning Design System (SLDS) resources to the page so that your Lightning web components have SLDS styling. If you don’t want to add SLDS resources, extend from `ltng:outAppUnstyled` instead.

To reference this app on your Visualforce page, use the following JavaScript code, where `theNamespace` is the namespace prefix for the app. That is, either your org’s namespace, or the namespace of the managed package that provides the app.

```javascript
$Lightning.use("theNamespace:lwcvf", function () {});
```

If the app is defined in your org instead of a managed package, use the default `c` namespace, as shown in the next example. If your org doesn’t have a namespace defined, you _must_ use the default namespace.

For further details about creating a Lightning Out (beta) app, see [Lightning Out (Beta) Dependencies](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-dependencies.md).

## Step 3: Create a Component on a Visualforce Page

Finally, add your top-level component to a page using `$Lightning.createComponent(String type, Object attributes, String domLocator, function callback)`.

Let’s look at a sample Visualforce page that creates a `lightning:button` using the `lwcvf.app` from the previous example.

```visualforce
<apex:page>
    <apex:includeLightning />

    <div id="lightningvf" />

    <script>
        $Lightning.use("c:lwcvf", function() {
          $Lightning.createComponent("lightning:button",
              { label : "Press Me!" },
              "lightningvf",
              function(cmp) {
                console.log("button was created");
                // do some stuff
              }
          );
        });
    </script>
</apex:page>
```

The `$Lightning.createComponent()` call creates a button with a “Press Me!” label. The button is inserted in a DOM element with the ID `lightningvf`. After the button is added and active on the page, the callback function is invoked and executes a `console.log()` statement. The callback receives the component created as its only argument. In this simple example, the button isn't configured to do anything.

**important:** You can call `$Lightning.use()` multiple times on a page, but all calls must reference the same Lightning Out (beta) app.

For further details about using `$Lightning.use()` and `$Lightning.createComponent()`, see [Lightning Out (Beta) Markup](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-markup.md).

## Browser Third-Party Cookies

Lightning components set cookies in a user’s browser. Since Lightning components and Visualforce are served from different domains, those cookies are considered third-party cookies. Your users must allow third-party cookies in their browser settings. See [Lightning Out (Beta) Requirements](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-third-party-cookies.md).

**See Also**

- [Use Components Outside Salesforce with Lightning Out (Beta)](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out.md)
