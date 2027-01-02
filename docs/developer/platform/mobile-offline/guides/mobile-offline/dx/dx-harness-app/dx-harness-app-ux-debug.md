---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66bdd89d359b9ff36d238866a3dc6e6cee454122f0ff83e6ab26ccb65d34e35a
title: Test Harness Debug Tab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-ux-debug.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-ux-debug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed992d0fddccb7173289c7437a327dcc437e28c16e5a90432088918b9b432116
products:
  - Mobile App
---

# Test Harness Debug Tab

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

The Debug tab of the Test Harness app is a developer-centric tool for inspecting network logs, navigating to page references, and switching applications.

![Debug tab](https://developer.salesforce.com/media/mobile-offline/dx_harness_debug_tab.png)

## Page Refs

This is an advanced feature. It allows you to provide a list of resources to be primed by the LWC Offline engine. Each resource is specified as a `PageReference` using JSON.

**note:** This tool is under development. It should be used only with guidance from a Salesforce representative.

## Network Logs

This card allows you to capture and inspect details regarding the network requests made by your Lightning web components. The tool captures requests after you tap **Start**, and stops capturing them when you tap **Stop**. To see a list of captured requests, tap **Show**. The list shows the type and URL of the request, and the response code and duration. Tap a specific request to see further details, such as the headers and body of the request and response.

## LightningSDK Control

This card provides controls for affecting the LWC Offline engine. Currently, the only option is **Rebootstrap**. Use **Rebootstrap** to reload a component under development when you’ve made changes to the component’s code. This allows you to quickly reload a custom component, without quitting and restarting the Test Harness app.

## Application Context

This card allows you to switch between applications for testing. Currently, the supported apps are the Salesforce Mobile App Plus and the Field Service App.

Field Service App users must have the Field Service Mobile license and permission set enabled. See [Field Service Permission Set Licenses](https://help.salesforce.com/s/articleView?id=service.fs_perm_set_licenses.htm) for more information.

**note:** Switching applications closes the app session. Reopen the app for the change to take effect.
