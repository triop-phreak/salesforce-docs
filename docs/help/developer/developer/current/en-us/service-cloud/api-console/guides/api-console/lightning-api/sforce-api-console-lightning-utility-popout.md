---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3033a43d1db921b1271e832e5eda42cb3958b23548c834367aa7eb295b8c4e9
title: Using Pop-Out Utilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-lightning-utility-popout.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-utility-popout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 533d18823c5215b1b62eea5530a076b8693db4a063d8e452a71deb38afa7d973
products:
  - Service Cloud
---

# Using Pop-Out Utilities

Utilities that support pop-out can be “popped out” of the utility bar and into their own separate child windows.

To pop a utility out, click the ![The pop-out icon](https://developer.salesforce.com/media/api-console/popout_icon.png) icon. From there, you can pop the utility back into the utility bar with the ![The pop-in icon](https://developer.salesforce.com/media/api-console/popin_icon.png) icon, or close the utility. Pop-out utilities are the Lightning equivalent to multi-monitor components in Classic.

**note:** Popping-out docked utility bar items isn't supported in Lightning Experience on iPad Safari.

## Standard Utilities

Pop-out is supported for these standard utilities. Standard utilities are utilities that are included with Salesforce.

-   Open CTI Softphone
-   History
-   Rich Text
-   Report Chart
-   Visualforce
-   Flow
-   List View
-   Recent Items
-   Chatter Feed
-   Chatter Publisher
-   Notes

## Custom Utilities

Pop-out is available for custom utilities. To enable pop-out for custom utilities, activate the **Utility Bar: Enable Pop-Out for Custom Utilities** critical update. The critical update enables pop-out for all utilities in the “Custom” and “Custom – Managed” categories. Test your custom utilities in a sandbox environment before you enable the update.

## Disabling Pop-Out

If you don’t want your custom utility to be popped out, you can disable pop-out in two ways.

**Disabling Pop-Out within the Component**

Use the `lightning:utilityItem` interface in your component and set the `supportsPopOut` attribute to `false` to disable pop-out.

```html
<aura:component implements="lightning:utilityItem">
    <aura:attribute name="supportsPopOut" type="Boolean" default="false" />
</aura:component>
```

Disabling pop-out within the component itself is a useful and simple way to ensure that the component can never be popped out.

**Disabling Pop-Out with the Lightning Console JavaScript API**

Use the `disableUtilityPopOut()` method and set the `disabled` argument to `true` to disable utility pop-out.

If you’re migrating from a Classic console app and using a Visualforce page for your utility, we automatically respect if `setCustomConsoleComponentPopoutable` is set to false.

Disabling pop-out with the Lightning Console JavaScript API allows you to enable and disable pop-out in real time.

-   **[Supported APIs](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-utility-popout-supported-apis.md)**  


    A list of methods and events that support utility pop-out.


**See Also**  


-   [disableUtilityPopOut() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-disableutilitypopout.md)

