---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3fe0fdf242ed504856c48eff65696971ead5378b96bc0f76dbacdf5cdf7b07b
title: Methods for Application-Level Custom Console Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/methods/app-components/sforce-api-console-methods-app-components.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-app-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c30f4f74db255ed264cc2f91c9b13475cad5b1b5890b64aff3d92a7e39571b93
products:
  - Service Cloud
---

# Methods for Application-Level Custom Console Components

Custom console components let you customize, extend, or integrate the footer, sidebars, highlights panels, and interaction logs of a Salesforce console using Visualforce, canvas apps, lookup fields, or related lists. Administrators can add components to either:

-   Page layouts to display content on specific pages
-   Salesforce console apps to display content across all pages and tabs

-   **[addToBrowserTitleQueue()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-addtobrowsertitlequeue.md)**  


    Adds a browser tab title to a list of titles, which rotates every three seconds. This method is only available in API version 28.0 or later.

-   **[blinkCustomConsoleComponentButtonText()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-blinkcustomconsolecomponentbuttontext.md)**  


    Blinks a button’s text on an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

-   **[isCustomConsoleComponentPoppedOut()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponentpoppedout.md)**  


    Determines if a custom console component is popped out from a browser. To use this method, multi-monitor components must be turned on. This method is only available in API version 30.0 or later.

-   **[isCustomConsoleComponentWindowHidden()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponentwindowhidden.md)**  


    Determines if the application-level custom console component window is hidden. This method is available in API versions 25.0 through 31.0.

-   **[isCustomConsoleComponentHidden()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-iscustomconsolecomponenthidden.md)**  


    Determines if the application-level custom console component window is hidden. This method is available in API version 32.0 and later. In API version 31.0 and earlier, this method was called `isCustomConsoleComponentWindowHidden()`.

-   **[isInCustomConsoleComponent()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-isincustomconsolecomponent.md)**  


    Determines if the page is in an application-level custom console component. This method is only available in API version 25.0 or later.

-   **[onCustomConsoleComponentButtonClicked()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-oncustomconsolecomponentbuttonclicked.md)**  


    Registers a function to call when a button is clicked on an application-level custom console component. This method is only available in API version 25.0 or later.

-   **[removeFromBrowserTitleQueue()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-removefrombrowsertitlequeue.md)**  


    Removes a browser tab title from the list of titles, which rotates every three seconds. This method is only available in API version 28.0 or later.

-   **[runSelectedMacro()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-runselectedmacro.md)**  


    Executes the selected macro in the macro widget. This method is only available in API version 36.0 or later. This method isn’t supported in Lightning Console.

-   **[scrollCustomConsoleComponentButtonText()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-scrollcustomconsolecomponentbuttontext.md)**  


    Scrolls a button’s text on an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

-   **[selectMacro()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-selectmacro.md)**  


    Selects and displays a specific macro in the macro widget. This method is only available in API version 36.0 or later. This method isn’t supported in Lightning Console.

-   **[setCustomConsoleComponentButtonIconUrl()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttoniconurl.md)**  


    Sets the button icon URL of an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later.

-   **[setCustomConsoleComponentButtonStyle()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttonstyle.md)**  


    Sets the style of a button used to launch an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later. This method isn’t supported in Lightning Console.

-   **[setCustomConsoleComponentButtonText()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentbuttontext.md)**  


    Sets the text on a button used to launch an application-level custom console component that’s on a page. This method is only available in API version 25.0 or later.

-   **[setCustomConsoleComponentHeight()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentheight.md)**  


    Sets the window height of an application-level custom console component that’s on a page. This method is available in API version 32.0 or later.

-   **[setCustomConsoleComponentVisible()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentvisible.md)**  


    Sets the window visibility of an application-level custom console component that’s on a page. This method is available in API version 32.0 and later. In API version 31.0 and earlier, this method was called `setCustomConsoleComponentWindowVisible()`.

-   **[setCustomConsoleComponentWidth()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentwidth.md)**  


    Sets the window width of an application-level custom console component that’s on a page. This method is available in API version 32.0 or later.

-   **[setCustomConsoleComponentPopoutable()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentpopoutable.md)**  


    Sets a custom console component to be popped out or popped into a browser. To use this method, multi-monitor components must be turned on. This method is only available in API version 30.0 or later.

-   **[setCustomConsoleComponentWindowVisible()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setcustomconsolecomponentwindowvisible.md)**  


    Sets the window visibility of an application-level custom console component that’s on a page. This method is available in API versions 25.0 through 31.0. This method isn’t supported in Lightning Console.

-   **[setSidebarVisible()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-setsidebarvisible.md)**  


    Shows or hides a console sidebar based on `tabId` and region. This method is available in API version 33.0 or later. This method isn’t supported in Lightning Console.


