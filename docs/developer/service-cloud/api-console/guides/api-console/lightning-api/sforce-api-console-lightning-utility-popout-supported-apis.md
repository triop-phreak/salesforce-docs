---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 294fbad69caeb64174f3489051c67a34214c086568317d5ca96f95a683f0eeda
title: Supported APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-lightning-utility-popout-supported-apis.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-utility-popout-supported-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9245697e557653a86ab04dadbeec24ac13311bf8a628cd03e0f7be3827213f38
products:
  - Service Cloud
---

# Supported APIs

A list of methods and events that support utility pop-out.

**note:** Custom events aren’t supported while a utility is popped out. If custom events are critical to your utility’s functionality, we recommend disabling pop-out for your utility.

Lightning Web Components (LWC) doesn’t currently support working with background utility items.

**Lightning Console JavaScript API Methods for Navigation Items**

| Methods                                                                                                                             | Supports Pop-Out                                                        | Notes |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----- |
| [focusNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-focusnavigationitem.md)             | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getNavigationItems() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-getnavigationitems.md)               | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getSelectedNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-getselectednavigationitem.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [refreshNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-refreshnavigationitem.md)         | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [setSelectedNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-setselectednavigationitem.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |

**Lightning Console JavaScript API Methods for Workspace Tabs and Subtabs**

| Methods                                                                                                            | Supports Pop-Out                                                        | Notes |
| ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----- |
| [closeTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-closetab.md)                       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [disableTabClose() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-disabletabclose.md)         | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [focusTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-focustab.md)                       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [generateConsoleUrl() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-generateconsoleurl.md)   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getAllTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-getalltabinfo.md)             | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getEnclosingTabId() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-getenclosingtabid.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getFocusedTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-getfocusedtabinfo.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-gettabinfo.md)                   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [getTabURL() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-gettaburl.md)                     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [isConsoleNavigation() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-isconsolenavigation.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [isSubtab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-issubtab.md)                       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [openConsoleUrl() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-openconsoleurl.md)           | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [openSubtab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-opensubtab.md)                   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [openTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-opentab.md)                         | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [refreshTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-refreshtab.md)                   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [setTabHighlighted() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-settabhighlighted.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [setTabIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-settabicon.md)                   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [setTabLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/workspaceapi/sforce-api-console-lightning-settablabel.md)                 | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |

**Lightning Console JavaScript API Methods for the Utility Bar**

| Methods                                                                                                                 | Supports Pop-Out                                                        | Notes                           |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------- |
| [getAllUtilityInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-getallutilityinfo.md)         | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [getEnclosingUtilityId() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-getenclosingutilityid.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [getUtilityInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-getutilityinfo.md)               | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [minimizeUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-minimizeitem.md)                | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) | Returns `false` when popped out |
| [onUtilityClick() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-onutilityclick.md)               | ![Red x mark](https://developer.salesforce.com/media/api-console/redX.png)                |                                 |
| [openUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-openutility.md)                     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setPanelHeaderIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setpanelheadericon.md)       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setPanelHeaderLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setpanellabel.md)           | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setPanelHeight() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setpanelheight.md)               | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setPanelWidth() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setpanelwidth.md)                 | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setUtilityHighlighted() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setutilityhighlighted.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setUtilityIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setutilityicon.md)               | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [setUtilityLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-setutilitylabel.md)             | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                 |
| [toggleModalMode() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/guide/utilitybarapi/sforce-api-console-lightning-togglemodalmode.md)             | ![Red x mark](https://developer.salesforce.com/media/api-console/redX.png)                |                                 |

**Lightning Console JavaScript API Events**

| Events                                                                     | Supports Pop-Out                                                        | Notes |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----- |
| [lightning:tabClosed](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabclosed.md)       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [lightning:tabCreated](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabcreated.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [lightning:tabFocused](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabfocused.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [lightning:tabRefreshed](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabrefreshed.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [lightning:tabReplaced](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabreplaced.md)   | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |
| [lightning:tabUpdated](https://developer.salesforce.com/docs/service/api-console/guide/events/sforce-api-console-events-tabupdated.md)     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |

**Salesforce Classic Console API Methods for Primary Tabs and Subtabs**

| Methods                                                                        | Supports Pop-Out                                                        | Notes |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | ----- |
| [isInConsole()](https://developer.salesforce.com/docs/service/api-console/classic-api/methods/tabs/sforce-api-console-isinconsole.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |       |

**Salesforce Classic Console API Events**

| Events                                                                                           | Supports Pop-Out                                                        | Notes                                                                                              |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [removeEventListener()](https://developer.salesforce.com/docs/service/api-console/classic-api/methods/events/sforce-api-console-removeeventlistener.md) | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                                                                                    |
| [fireEvent()](https://developer.salesforce.com/docs/service/api-console/classic-api/methods/events/sforce-api-console-fireevent.md)                     | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) | `fireEvent()` returns `success true` even when eventListeners for the given eventType are removed. |
| [addEventListener()](https://developer.salesforce.com/docs/service/api-console/classic-api/methods/events/sforce-api-console-addeventlistener.md)       | ![Checkmark icon](https://developer.salesforce.com/media/api-console/checkmark_16x16.png) |                                                                                                    |

