---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7ab1e15c6bd7a8ab9fa9479565943824f9480ce47438ee55622d92a99dab055
title: Methods for Workspace Tabs and Subtabs in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-methods-lightning-workspaceapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning-workspaceapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197b2190fb2ab02bca8622cb645140820a747a2daf58adab5eb8a4867a4fccca
products:
  - Service Cloud
---

# Methods for Workspace Tabs and Subtabs in Lightning Experience

A Lightning console app displays Salesforce pages as workspace tabs or subtabs. A workspace tab displays the main work item or record, such as an account. A subtab displays related records, such as an account’s contacts or opportunities.

These methods work with workspace tabs and subtabs in Lightning console apps. Both Lightning Web Components (LWC) and Aura Components are supported unless otherwise specified.

**note:** Keep in mind that tabIds are case sensitive.

-   **[addToBrowserTitleQueue() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-addtobrowsertitlequeue.md)**  


    Adds a string to a list of titles that rotate in the browser title bar every three seconds.This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[closeTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-closetab.md)**  


    Closes a workspace tab or subtab. This method works only in Lightning console apps.

-   **[disableTabClose() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-disabletabclose.md)**  


    Prevents a workspace tab or subtab from closing. This method removes the close button from a tab or subtab, and disables the keyboard shortcuts that close tabs and subtabs. This method works only in Lightning console apps.

-   **[focusTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-focustab.md)**  


    Focuses a workspace tab or subtab. This method works only in Lightning console apps.

-   **[generateConsoleUrl() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-generateconsoleurl.md)**  


    Generates a URL for a workspace tab and its subtabs. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[getAllTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-getalltabinfo.md)**  


    Returns information about all open tabs. This method works only in Lightning console apps.

-   **[getEnclosingTabId() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-getenclosingtabid.md)**  


    Returns the ID of the enclosing tab. This method isn’t supported for Lightning Web Components (LWC).

-   **[getFocusedTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-getfocusedtabinfo.md)**  


    Returns information about the focused workspace tab or subtab. This method works only in Lightning console apps.

-   **[getTabInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-gettabinfo.md)**  


    Returns information about the specified tab. This method works only in Lightning console apps.

-   **[getTabURL() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-gettaburl.md)**  


    Returns the URL of the specified tab. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[isConsoleNavigation() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-isconsolenavigation.md)**  


    Determines whether the app it’s used within uses console navigation. This method isn’t supported for Lightning Web Components (LWC).

-   **[isSubtab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-issubtab.md)**  


    Checks whether a tab is a subtab. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[openConsoleUrl() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-openconsoleurl.md)**  


    Opens a URL generated by `generateConsoleUrl()`. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[openSubtab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-opensubtab.md)**  


    Opens a subtab within a workspace tab. If the subtab is already open, the subtab is focused. This method works only in Lightning console apps.

-   **[openTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-opentab.md)**  


    Opens a new workspace tab. If the tab is already open, the tab is focused.

-   **[refreshTab() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-refreshtab.md)**  


    Refreshes a workspace tab or a subtab specified by `tabId`. Keep in mind that the first subtab has the same `tabId` as the workspace tab. This method works only in Lightning console apps.

-   **[removeFromBrowserTitleQueue() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-removefrombrowsertitlequeue.md)**  


    Removes a string from a list of titles that rotate in the browser title bar every three seconds. This method works only in Lightning console apps. This method isn’t supported for Lightning Web Components (LWC).

-   **[setTabHighlighted() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-settabhighlighted.md)**  


    Highlights the specified tab with a different background color and a badge. Tab highlights don’t persist after reloading a Lightning console app. This method works only in Lightning console apps.

-   **[setTabIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-settabicon.md)**  


    Sets the icon and alternative text of the specified tab. This method works only in Lightning console apps.

-   **[setTabLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lightning-settablabel.md)**  


    Sets the label of the specified tab. This method works only in Lightning console apps.

-   **[EnclosingTabId Context Wire Adapter for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lwc-enclosingtabid.md)**  


    Returns the ID of the enclosing tab or subtab. This wire adapter is available for Lightning Web Components (LWC) only.

-   **[IsConsoleNavigation Context Wire Adapter for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/workspaceapi/sforce-api-console-lwc-isconsolenavigation.md)**  


    Determines whether the app it’s used within uses console navigation. This wire adapter is available for Lightning Web Components (LWC) only.


