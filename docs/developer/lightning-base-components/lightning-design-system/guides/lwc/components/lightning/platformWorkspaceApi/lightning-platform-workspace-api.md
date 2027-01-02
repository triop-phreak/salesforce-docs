---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39262be9bb9d2c252453360d2bd96aadc09e8c69e9fe2b28ccb91d2930e66d5d
title: Platform Workspace API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/platformWorkspaceApi/lightning-platform-workspace-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-workspace-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2da11d423ce18e0eeec7e06af6203fe892aec8e36b4c84faa6891011cf4681c
products:
  - Salesforce Platform
---
# Platform Workspace API

**`lightning/platformWorkspaceApi`**

Work with workspace tabs and subtabs in a Lightning console app using the `lightning/platformWorkspaceApi` module. The `lightning/platformWorkspaceApi` module requires API version 59.0 or later.

**For Use In**

Lightning Experience


**Develop**

The `lightning/platformWorkspaceApi` module provides LWC Workspace API methods to control workspace tabs and subtabs in a Lightning console app. All the methods in the `lightning/platformWorkspaceApi` module return a promise. Required method parameters are explicitly passed as individual arguments. Optional parameters are passed into an object as the last argument of the method.

To use the Workspace API in your component, import the functions in your component's JavaScript file.

```javascript
import {
  EnclosingTabId,
  IsConsoleNavigation,
  closeTab,
  disableTabClose,
  focusTab,
  getAllTabInfo,
  getFocusedTabInfo,
  getTabInfo,
  openSubtab,
  openTab,
  refreshTab,
  setTabHighlighted,
  setTabIcon,
  setTabLabel,
} from "lightning/platformWorkspaceApi";
```

The following example toggles the highlight of a focused tab in the Lightning console app.

```javascript
// c/myComponent.js
import { LightningElement, wire } from "lwc";
import {
  IsConsoleNavigation,
  getFocusedTabInfo,
  setTabHighlighted,
} from "lightning/platformWorkspaceApi";

export default class MyComponent extends LightningElement {
  @wire(IsConsoleNavigation) isConsoleNavigation;

  onToggleHighlightTab(event) {
    if (!this.isConsoleNavigation) {
      return;
    }
    const { highlighted } = event.detail;
    getFocusedTabInfo().then((tabInfo) => {
      const { tabId } = tabInfo;
      setTabHighlighted(tabId, highlighted, {
        pulse: true,
        state: "success",
      });
    });
  }
}
```

For this module's documentation, see [Methods for Workspace Tabs and Subtabs in Lightning Experience](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_methods_lightning_workspaceAPI.htm) in the Console Developer Guide.

To work with Lightning console app events in your component, subscribe to the [Lightning message channels for the Aura application events](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_js_events.htm) that you want to listen for.


**Specifications**



