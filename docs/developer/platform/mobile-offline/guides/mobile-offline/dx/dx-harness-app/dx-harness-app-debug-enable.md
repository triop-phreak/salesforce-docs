---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddeea551ead94f0a81ae0857c03565db1e4659d1468ea97d5c1ed6548e6f6b31
title: Enable Debugging for LWC Developers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-debug-enable.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-debug-enable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57f465a242829741c3e86aa07ea5567a11eec7e9081ce54e08e6ae574ec4132d
products:
  - Mobile App
---

# Enable Debugging for LWC Developers

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

Enable debugging settings for each LWC developer user who needs to use debugging tools while developing their LWCs.

Debugging settings apply whether you’re using Test Harness or other Salesforce mobile apps during debugging.

## Enable Debug Mode

In normal use, Salesforce minifies and compresses JavaScript, HTML, CSS, and other assets for improved performance. These alterations can make it more difficult to debug your components. For example, tracing execution of your component’s JavaScript code is much harder when the code has been minified.

The solution is to enable Debug Mode for users who are developing LWCs.

- In Salesforce, from Setup, enter `Debug Mode` in the Quick Find box, then select **Debug Mode Users**.
- In the user list, locate any users who need debug mode enabled.
- Enable the checkbox next to users for whom you want to enable debug mode.

More details, including a more complete description of the effects of Debug Mode, are available in “Enable Debug Mode in Salesforce” in the _Lightning Web Components Developer Guide_.

## Debugging and Lightning Web Security

Lightning Locker and Lightning Web Security (LWS) enhance the security of your Salesforce org by enforcing certain rules about component behavior, partially isolating components from each other, and other measures. The effects on your component code can be significant, but are most likely to be problematic during debugging.

If, during debugging, your efforts are blocked by running into proxy objects, **temporarily** disable Lightning Web Security. This will allow you to access LWC objects directly, instead of via proxies.

For much more detail, see “Debug Components in an Org With LWS Enabled” in the _Lightning Web Components Developer Guide_.

**See Also**

- [_Lightning Web Components Developer Guide:_ Enable Debug Mode in Salesforce](https://developer.salesforce.com/docs/platform/lwc/guide/debug-mode-enable.html)
- [_Lightning Web Components Developer Guide:_ Debug Components in an Org With LWS Enabled](https://developer.salesforce.com/docs/platform/lwc/guide/debug-lwsec.html)
