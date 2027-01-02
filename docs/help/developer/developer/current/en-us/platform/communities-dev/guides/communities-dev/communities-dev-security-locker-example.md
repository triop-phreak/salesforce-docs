---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b79bd7ce5c802d198da92a9920fdcf0fd09271cf3a5082ff99be2252e0b53d7
title: "Example: Adobe Analytics and Lightning Locker in Aura Sites"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-locker-example.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-locker-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c03988f56970e22edc918e532984939550271dbefebca78397163a006c612528
products:
  - Experiences
---

# Example: Adobe Analytics and Lightning Locker in Aura Sites

Because Adobe Analytics interacts with components in your Aura site, Lightning Locker can produce unexpected results. The recommended workaround is to isolate Adobe Analytics by using JavaScript Custom Events in your `head` markup. Adobe Analytics can then interact with components without being responsible for loading or referencing that resource directly.

**tip:** LWR sites can include analytics by using a different strategy. For more information, see [Integrate Third-Party Libraries Using the Privileged Script Tag](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/advanced_privileged_script.htm) in *LWR Sites for Experience Cloud*.

## Include Adobe Analytics in Your Aura Site

Add the Adobe Analytics script and applicable event listeners to your site’s `head` markup using the `script` tag.

```javascript

<script> 
    document.addEventListener('analyticsEvent', function(e) {
        //add logic here to tell your dataLayer about the event
        //dataLayer.action = e.detail.action;
        //dataLayer.label = e.detail.label;
        //or map payload to an AA library event
    });
    
    document.addEventListener('analyticsViewChange', function() {
    });
</script>
<script src="full-url-to-your-adobe-script" async></script>
```

## Use Custom Events

For any component you want to interact with Adobe Analytics, implement a custom event using the `detail` property. This property passes data through the event to the listener and is mapped to the `dataLayer` in your `head` markup listener. The custom events can then be dispatched to any resource that extends `EventTarget`.

```javascript

document.dispatchEvent(new CustomEvent('analyticsEvent', {'detail': {action: 'click', label: 'Submitted Case'}}));
```

**note:** Be aware of the data you’re passing with the JavaScript `CustomEvent` constructor, and ensure that your usage is secure. Any JavaScript running on your page, including Adobe Analytics, can potentially listen for your event names and read this data.

## Implement Additional Events for Aura Components

If Adobe Analytics interacts with an Aura component, you also must implement the `forceCommunity:routeChange` and `aura:locationChange ` events.

`forceCommunity:routeChange` tracks view changes within the Lightning Component Framework.

```javascript
<aura:component implements="forceCommunity:availableForAllPageTypes">
    <aura:handler event="forceCommunity:routeChange" action="{!c.handleRouteChange}" />
</aura:component>
```

```javascript
handleRouteChange : function(component, event, helper) {
    document.dispatchEvent(new Event('analyticsViewChange'));
}
```

`aura:locationChange` indicates that the hash part of the URL in the browser's location bar has been modified. However, changing the hash part of a location URL is used only rarely—for example, to implement a tab change in the Tabs component.

**See Also**  


-   [*Salesforce Help*: Add Markup to the Page `<head>` to Customize Your Experience Builder Site](https://help.salesforce.com/articleView?id=experience.community_builder_page_head.htm&type=5)
-   [*Lightning Web Components Reference*: Route Change](https://developer.salesforce.com/docs/component-library/bundle/forceCommunity:routeChange/documentation)
-   [*Lightning Web Components Reference*: Location Change](https://developer.salesforce.com/docs/component-library/bundle/aura:locationChange/documentation)
-   [*Lightning Aura Components Developer Guide*: What is the Lightning Component Framework?](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)

