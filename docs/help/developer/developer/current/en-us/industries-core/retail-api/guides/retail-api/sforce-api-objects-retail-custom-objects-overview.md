---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dcda6979663d4874dfffa210a1322ecb886ef31084b5f9750dfd043a5b25b3e
title: Custom Objects for Sync Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-retail-custom-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-retail-custom-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cddf2a86371152791abd8351bf8e92c82f9c9e5f7c8eb59666738816c8cc723
products:
  - Consumer Goods
---

# Custom Objects for Sync Management

Consumer Goods Cloud data model provides custom objects and fields to support sync management.

-   **[cgc_sync__Sync_API_Log__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-api-log__c.md)**  


    Stores performance information that's executed on synchronization endpoints. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Client_App_Profile_Mapping__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-client-app-profile-mapping__c.md)**  


    Maps either a user, role, or profile to a specific sync configuration. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Client_Registration__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__client-registration__c.md)**  


    Stores the details of the Consumer Goods Cloud offline mobile app device that a synchronization request to Salesforce is initiated from. This object is available in API version 61.0 and later.

-   **[cgc_sync__Sync_Config__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-config__c.md)**  


    Represents the settings for synchronization engine client and its backend. For example, background sync, sync on startup, and Apex endpoint thresholds. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_ID_Mapping__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-id-mapping__c.md)**  


    Contains information about the mappings of the local mobile application IDs to Salesforce IDs. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_History__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-history__c.md)**  


    Stores information about every sync that's performed on the mobile app along with its status information and associated Key Performance Indicators (KPIs). This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_History_Detail__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-history-detail__c.md)**  


    Contains detailed information about all sync history records. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Message__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-message__c.md)**  


    Represents the messages that are exposed to a mobile app user during the sync process. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Message_Translation__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-message-translation__c.md)**  


    Contains translated sync messages. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Metadata_Changes__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-metadata-changes__c.md)**  


    Stores the timestamps for the changes that are made in the metadata. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Component__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-component__c.md)**  


    Contains the settings for different customizable UI components in the theme. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Domain__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-domain__c.md)**  


    Stores information about domains that are available as dropdown boxes in the mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg__c.md)**  


    Deployment packages that contain application runtime artifacts of the mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_As__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg-as__c.md)**  


    Contains information about the recipient of the deployment package. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Depl_Pkg_Inst__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-depl-pkg-inst__c.md)**  


    Maintains a record of the installed deployment packages, their installation timestamps, and devices on which those packages are deployed. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Installation__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-installation__c.md)**  


    Contains information about the user to whom the deployment package is to be distributed. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Log__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-log__c.md)**  


    Stores the error messages and warnings that occurred in the mobile app. Such error messages and warnings are uploaded every time a user runs the upload to Salesforce action in the mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Macro__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-macro__c.md)**  


    Contains the color macros that are used for themes. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_PL_Config__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-config__c.md)**  


    Contains the mapping information of picklists for dropdown boxes in the mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_PL_Map__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-map__c.md)**  


    Contains the mapping information of picklists and dropdown boxes in the mobile application. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_PL_Map_Ext__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-map-ext__c.md)**  


    Contains the mapping information of picklists and dropdown boxes in the mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_PL_Repo__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-pl-repo__c.md)**  


    Represents the repository of dropdown boxes in a mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Mobile_App_Theme__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-mobile-app-theme__c.md)**  


    Represents the themes of a mobile app. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Named_Fetch_Tree_Nodes__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-named-fetch-tree-nodes__c.md)**  


    Contains information about the nodes that are used to construct the tree structure of sync objects. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Named_Query__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-named-query__c.md)**  


    Contains details and SOQL (Salesforce Object Query Language) statements for a named query. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Remote_Request__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-remote-request__c.md)**  


    Stores requests to trigger technical activities on the mobile app. For example, data resupply and clean-up upload queue. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Report_Links__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-report-links__c.md)**  


    Contains information about the conjunction object for reports and related logs. This object is available in API version 53.0 and later.

-   **[cgc_sync__Sync_Tracked_Object_Config__c](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cgc-sync-r1__sync-tracked-object-config__c.md)**  


    Contains configurations for tracked objects including data distribution, sync settings, and client schema. This object is available in API version 53.0 and later.


