---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12211f07affa53777896f051707bf9aa0253b0c1597e68da676075db74bc1f2d
title: Methods for Navigation Items in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/navigationitemapi/sforce-api-console-methods-lightning-navigationitemapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning-navigationitemapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91f29b09a33639dabb8461e5e6987a47f158c93323fb45ee8c80303951ae64ee
products:
  - Service Cloud
---

# Methods for Navigation Items in Lightning Experience

Lightning console apps display an item menu that lets users select navigation items, such as cases, contacts, and accounts. Salesforce admins choose which navigation items to display in the navigation menu. Both Lightning Web Components (LWC) and Aura Components support the navigation items methods, with usage differences noted on each method.

These methods work with navigation items in Lightning console apps.

-   **[focusNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/navigationitemapi/sforce-api-console-lightning-focusnavigationitem.md)**  


    Focuses on the selected navigation object and opens the object's home page. Typically, standard and custom objects open the object's list view. If split view is open, focus remains on the selected navigation object. This method works only in Lightning console apps.

-   **[getNavigationItems() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/navigationitemapi/sforce-api-console-lightning-getnavigationitems.md)**  


    Returns information about all the items in the navigation menu. This method works only in Lightning console apps.

-   **[getSelectedNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/navigationitemapi/sforce-api-console-lightning-getselectednavigationitem.md)**  


    Returns information about the selected navigation item. This method works only in Lightning console apps.

-   **[refreshNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/navigationitemapi/sforce-api-console-lightning-refreshnavigationitem.md)**  


    Refreshes the selected navigation object's home page. Typically, standard and custom objects open the object's list view. If split view is open, it's refreshed. This method works only in Lightning console apps.

-   **[setSelectedNavigationItem() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/navigationitemapi/sforce-api-console-lightning-setselectednavigationitem.md)**  


    Sets the selected navigation item to a specific ID. This method works only in Lightning console apps.


