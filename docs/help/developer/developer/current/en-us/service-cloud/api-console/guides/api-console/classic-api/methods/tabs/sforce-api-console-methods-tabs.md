---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea1dea8725e0d9b97f7aa51a236bd5ea5c3ade7f1a5160cc6a59a0ceeffcd8ff
title: Methods for Primary Tabs and Subtabs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/tabs/sforce-api-console-methods-tabs.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-tabs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f3a79e56746698827d75531775c6976b1c84e2a8cf5cfe10959127865d6494
products:
  - Service Cloud
---

# Methods for Primary Tabs and Subtabs

A Salesforce console displays Salesforce pages as primary tabs or subtabs. A primary tab displays the main item to work on, such as an account. A subtab displays related items, such as an account’s contacts or opportunities.

-   **[closeTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-closetab.md)**  


    Closes a specified primary tab or subtab. Keep in mind that closing the first tab in a primary tab closes the primary tab itself. This method is only available in API version 20.0 or later.

-   **[disableTabClose()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-disabletabclose.md)**  


    Prevents a user from closing a tab or a subtab. If the ID parameter doesn’t specify a tab, the enclosing tab is used. You can also use this method to re-enable a tab that has been disabled. Available in API version 36.0 or later.

-   **[focusPrimaryTabById()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focusprimarytabbyid.md)**  


    Focuses the browser on a primary tab that is already open with the specified ID. This method is only available in API version 22.0 or later.

-   **[focusPrimaryTabByName()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focusprimarytabbyname.md)**  


    Focuses the browser on a primary tab that is already open with the specified name. This method is only available in API version 22.0 or later.

-   **[focusSidebarComponent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussidebarcomponent.md)**  


    Focuses the browser on a sidebar component. Use this method to focus on a component with the tab or accordion sidebar style.

-   **[focusSubtabById()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussubtabbyid.md)**  


    Focuses the browser on a subtab that is already open with the specified ID. This method is only available in API version 22.0 or later.

-   **[focusSubtabByNameAndPrimaryTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussubtabbynameandprimarytabid.md)**  


    Focuses the browser on a subtab that is already open with the specified name and primary tab ID. This method is only available in API version 22.0 or later.

-   **[focusSubtabByNameAndPrimaryTabName()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-focussubtabbynameandprimarytabname.md)**  


    Focuses the browser on a subtab that is already open with the specified name and primary tab name. This method is only available in API version 22.0 or later.

-   **[generateConsoleUrl()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-generateconsoleurl.md)**  


    Generates a URL to a tab, or group of related tabs, in the Salesforce console. If any tabs include external URLs, then add the external URLs to the console’s allowlist so that they can display correctly.This method is only available in API version 28.0 or later.

-   **[getEnclosingPrimaryTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingprimarytabid.md)**  


    Returns the ID of the current primary tab. This method works within a primary tab or subtab, not within the navigation tab or custom console components. This method is only available in API version 20.0 or later.

-   **[getEnclosingPrimaryTabObjectId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingprimarytabobjectid.md)**  


    Returns the object ID of the current primary tab, which contains a subtab. For example, a case ID or account ID. This method works within a primary tab or subtab. This method is only available in API version 24.0 or later.

-   **[getEnclosingTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getenclosingtabid.md)**  


    Returns the ID of the tab that contains the current Visualforce page, which may be a primary tab or subtab. This method will work if the call is made within a component enclosed within a subtab. This method is only available in API version 20.0 or later.

-   **[getFocusedPrimaryTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedprimarytabid.md)**  


    Returns the ID of the primary tab on which the browser is focused. This method is only available in API version 25.0 or later.

-   **[getFocusedPrimaryTabObjectId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedprimarytabobjectid.md)**  


    Returns the object ID of the primary tab on which the browser is focused. This method is only available in API version 25.0 or later.

-   **[getFocusedSubtabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedsubtabid.md)**  


    Returns the ID of the subtab on which the browser is focused. For example, a case ID or account ID. This method is only available in API version 25.0 or later.

-   **[getFocusedSubtabObjectId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getfocusedsubtabobjectid.md)**  


    Returns the object ID of the subtab on which the browser is focused. For example, a case ID or account ID. This method is only available in API version 24.0 or later.

-   **[getPageInfo()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getpageinfo.md)**  


    Returns page information for the specified tab after its content has loaded. If the tab ID is null, it returns page information for the enclosing primary tab or subtab. Note that to get the page information from a custom console component, a `tabId` must be passed as the first parameter to this method.This method is only available in API version 26.0 or later.

-   **[getPrimaryTabIds()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getprimarytabids.md)**  


    Returns all of the IDs of open primary tabs. This method is only available in API version 26.0 or later.

-   **[getSubtabIds()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-getsubtabids.md)**  


    Returns all of the IDs of the subtabs on the primary tab specified by a primary tab ID. If the primary tab ID is null, it returns the IDs of the subtabs on the current primary tab. This method can only be called from a custom console component or a detail page overwritten by a Visualforce page. This method is only available in API version 26.0 or later.

-   **[getTabLink()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-gettablink.md)**  


    Retrieves the URL to a tab, or group of related tabs, from the Salesforce console. This method is only available in API version 28.0 or later.

-   **[isInConsole()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-isinconsole.md)**  


    Determines if the page is in the Salesforce console. This method is only available in API version 22.0 or later.

-   **[onEnclosingTabRefresh()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onenclosingtabrefresh.md)**  


    Registers a function to call when the enclosing tab refreshes. This method is only available in API version 24.0 or later.

-   **[onFocusedPrimaryTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfocusedprimarytab.md)**  


    Registers a function to call when the focus of the browser changes to a different primary tab. This method is only available in API version 25.0 or later.

-   **[onFocusedSubtab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-onfocusedsubtab.md)**  


    Registers a function to call when the focus of the browser changes to a different subtab. This method is only available in API version 24.0 or later.

-   **[onTabSave()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-ontabsave.md)**  


    Registers and calls a callback method when a user clicks **Save** in a subtab’s Unsaved Changes dialog box. When using this method, call [`setTabUnsavedChanges()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabdirty.md) in the callback method. This notifies the console that the custom save operation completed. In the call to `setTabUnsavedChanges()`, pass the first parameter as `false` to indicate a successful save or `true` to indicate an unsuccessful save. This method is only available in API version 28.0 or later.

-   **[openConsoleUrl()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-openconsoleurl.md)**  


    Opens a URL created by the generateConsoleUrl() method (a URL to a tab, or group of related tabs, in the Salesforce console). This method is only available in API version 28.0 or later.

-   **[openPrimaryTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-openprimarytab.md)**  


    Opens a new primary tab to display the content of the specified URL, which can be relative or absolute. You can also override an existing tab. This method is only available in API version 20.0 or later.

-   **[openSubtab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-opensubtab.md)**  


    Opens a new subtab (within a primary tab) that displays the content of a specified URL, which can be relative or absolute. You can also override an existing subtab. Use to open a new subtab on a primary tab via the primary tab's ID. This method is only available in API version 20.0 or later.

-   **[openSubtabByPrimaryTabName()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-opensubtabbyprimarytabname.md)**  


    Opens a new subtab (within a primary tab) that displays the content of a specified URL, which can be relative or absolute. You can also override an existing subtab. Use to open a new subtab on a primary tab via the primary tab's name. This method is only available in API version 22.0 or later.

-   **[refreshPrimaryTabById()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshprimarytabbyid.md)**  


    Refreshes a primary tab specified by ID, including its subtabs. This method can't refresh subtabs with URLs to external pages or Visualforce pages. This method is only available in API version 22.0 or later.

-   **[refreshPrimaryTabByName()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshprimarytabbyname.md)**  


    Refreshes a primary tab specified by name, including its subtabs. This method can't refresh subtabs with URLs to external pages or Visualforce pages. This method is only available in API version 22.0 or later.

-   **[refreshSubtabById()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbyid.md)**  


    Refreshes a subtab with the last known URL with a specified ID. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

-   **[refreshSubtabByNameAndPrimaryTabId()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbynameandprimarytabid.md)**  


    Refreshes a subtab with the last known URL with the specified name and primary tab ID. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

-   **[refreshSubtabByNameAndPrimaryTabName()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-refreshsubtabbynameandprimarytabname.md)**  


    Refreshes a subtab with the last known URL with the specified name and primary tab name. This method can't refresh a subtab if the last known URL is an external page or a Visualforce page. This method is only available in API version 22.0 or later.

-   **[reopenLastClosedTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-reopenlastclosedtab.md)**  


    Reopens the last closed primary tab, and any of its subtabs that were open, the moment it was closed. This method is only available in API version 35.0 or later.

-   **[resetSessionTimeOut()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-resetsessiontimeout.md)**  


    Resets a session timeout for a console app. This method ensures that users can continue working on Visualforce pages without being prompted to log back in to the console when they return to a console tab or console component. This method is only available in API version 24.0 or later.

-   **[setTabUnsavedChanges()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabdirty.md)**  


    Sets the unsaved changes icon (![Unsaved changes on tab icon](https://developer.salesforce.com/media/api-console/dirtyIndicator.png) ) on subtabs to indicate unsaved data. This method is only available in API version 23.0 or later.

-   **[setTabIcon()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabicon.md)**  


    Sets an icon on the specified tab. If a tab is not specified, the icon is set on the enclosing tab. Use this method to customize a tab’s icon. This method is only available in API version 28.0 or later.

-   **[setTabLink()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settablink.md)**  


    Sets a console tab’s URL attribute to the location of the tab’s content. Use this method to generate secure console URLs when users navigate to tabs displaying content outside of the Salesforce domain.This method is only available in API version 28.0 or later.

-   **[setTabStyle()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabstyle.md)**  


    Sets a cascading style sheet (CSS) on the specified tab. If a tab is not specified, the CSS is set on the enclosing tab. Use this method to customize a tab’s look and feel. This method is only available in API version 28.0 or later.

-   **[setTabTextStyle()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabtextstyle.md)**  


    Sets a cascading style sheet (CSS) on a specified tab’s text. If a tab is not specified, the CSS is set on the enclosing tab’s text. Use this method to customize a tab’s text style. This method is only available in API version 28.0 or later.

-   **[setTabTitle()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-settabtitle.md)**  


    Sets the title of a primary tab or subtab. This method is only available in API version 20.0 or later.


