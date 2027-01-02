---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11fff3a1f1559975692b1af9f72b298f3d6753a933f2bc912bca4a140853c012
title: CardViewDropdown__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-cardviewdropdown__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-cardviewdropdown__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 312deb0aebd48916c217c02885d795a91925b39461e7c2195aacae36b9b4e435
products:
  - Health
---

# CardViewDropdown__c

Defines a tab navigation menu option on the patient card to open standard and custom pages or URLs as either primary or secondary tabs. Clicking an item in the menu opens a new tab or subtab for that patient.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Category__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the parent category that contains child navigation items. The category name acts as a heading and isn’t a clickable navigation link.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Descibes the menu navigation item.

### ParamString__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Add any extra URL parameters to the existing Visualforce page or URL to open the new tab.

### Rec_Open_Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of tab to use for this page: Primary or Subtab. A primary tab is the main item to work on. A subtab is related to an item on a primary tab.

### SubCategory__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Name of the child category in the menu list. This text is the clickable link that opens the page or tab.

### Type__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Content type of the new page. Specify VFpage or URL.

### URL__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL to access the page.

