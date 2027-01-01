---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f629bd46a0004b63ee236c5696d7613457452dfb3cf531f97ddeaf5f7379d95
title: Implement the Restore Application to Recover Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_restore_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9cb1137aebd6d73450838a5e709d76090050f18095572d5094c51bd08f8a835
description: The Restore application provides a comprehensive solution for restoring data based on backups to your org or instance.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Implement the Restore Application to Recover Data

The Restore application provides a comprehensive solution for restoring data based on backups to your org or instance.

You can address the following data recovery use cases using Own Data Platform's Backup & Restore to recover your data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note

- Backup & Restore features and functionality are available for use with Salesforce, ServiceNow, and Microsoft Dynamics CRM, unless otherwise specified.
- This topic contains UI examples from Salesforce.

- Repair data loss: For a selected service, restore deleted records, any deleted child records, and any deleted attachments. The user can choose to restore lost data of the selected, source service to:
    
    - Itself (the selected, source service)
    - A different, active service of the same provider
- Repair data corruption: For a selected service, restore corrupted field data/column data
- Restore full organization \[Salesforce only\]: For a selected Salesforce data service, whether a production or a sandbox service, restore all data deletions and data updates that occurred in any of the service’s objects
- Restore metadata \[Salesforce only\]: For a selected Salesforce metadata service, restore a metadata object. With this use case, the user can choose to restore lost metadata of the selected, source Salesforce metadata service to:
    - Itself (the selected, source Salesforce metadata service)
    - A different, active Salesforce metadata service

## Requirements

To work with Restore:

- You have purchased Own’s Backup & Recover product
- You have created a minimum of one service
- The created service has a minimum of two existing data backups

For the user roles and permissions that must be assigned to the authenticated user, including write access to objects/tables, refer to the topic RBAC for Recover in Own’s User Guide for your provider.

## Limitations and Non-Support

- The Own platform limits each account to a maximum of six jobs of the same type performing in parallel, which means a maximum of six Restore jobs can be performing in parallel. However, additional Restore jobs can be submitted to the job queue, while six Restore jobs are currently being processed
- When restoring data across environments, records can fail due to children (Child 3 in the example below) that also have dependencies on other objects (Parent 2 below) that aren't also children of the selected Parent (Parent 1 below).
    
    In the example, if you select Parent 1 which has 3 child objects:
    
    - Records on the selected object Parent 1 will succeed.
    - Records on Child 1 and Child 2 will succeed.
    - Records on Child 3 will fail because they're dependent on Parent 2 which isn't included in the restore, and doesn't exist in the destination sandbox environment.
    
    ![Parent and child records during restore](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/backup_recover_parent_child_records.png)
- Assets with sharing enabled: To restore an Asset object, either an AccountId or ContactIdn is required. (Salesforce default sharing setting for Assets requires a parent account and/or contact to be defined). If this restriction was removed and the default Asset sharing setting was changed the Own platform cannot restore it.
- ContentDocument objects cannot be restored to private libraries (only to public libraries). Restoring a ContentDocument can only be done if the private library and all the ContentDocument objects belong to the user that runs the restore (and the user has all the permissions required for the restore).
- The Restore application does not support/restore these objects/tables:
    - Any object/table excluded from the scope of a backup
    - Salesforce objects:
        - AccountPartner, ApexClass, ApexComponent, ApexTestQueueItem, ApexLog, ApexPage, ApexPageInfo, ApexTestResult, ApexTrigger, AppMenuItem, AsyncApexJob, AuraDefinitionInfo, AuraDefinitionBundleInfo, AuthSession
        - ClientBrowser
        - DataType
        - EntityDefinition, EventBusSubscriber
        - FieldDefinition, FlowInterview
        - KnowledgeArticleVersion
        - LoginIp
        - NavigationLinkSet
        - ObjectPermissions, OpportunityPartner, Organization
        - PermissionSet, ProcessInstanceWorkitem, Profile, Publisher
        - RecentlyViewed
        - SetupEntityAccess
        - TagDefinition
        - UserSetupEntityAccess
    - Microsoft Dynamics tables:
        - ReadOnly tables, for example, externalparty, interactionforemail
        - Solution aware tables, for example, canvasapp, workflow, role, privilege, msdyn\_sequence, fieldpermission, and webresource
- The Restore application does not support the following services:
    - Salesforce weekly export services
    - Workday services

## The Restore User Interface

- Restore is located in the Own user interface (UI) menu bar. When clicked, the Restore page displays.
- From the Source field drop-down menu, the available services are listed by provider (unsupported services are not listed in the Source field drop-down menu).
    - If the selected source service is a Salesforce metadata service, the user can only initiate a Restore metadata task.
    - Otherwise, based on the selected source service, select from the Type field drop-down menu any one of the following restore tasks:
        - Repair data loss
        - Repair data corruption
        - Restore full organization \[Salesforce only\]

- **[Restoring Data to ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restoring_data.htm&release=264.0.0&type=5)**  
    The Restore application provides a comprehensive solution for restoring data based on backups to your ServiceNow environment.
- **[Repair Data Loss and Data Corruption in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5)**  
    Retrieve all deleted records, child records, and attachments to maintain accurate and reliable data that minimizes downtime and meets critical compliance requirements. Correct field-level corruption to uphold data integrity and prevent cascading issues across related systems.
- **[Restore ServiceNow Data with Precision](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_data_with_precision.htm&release=264.0.0&type=5)**  
    The Precision Repair capabilities for ServiceNow provide a visual, interactive, and end-to-end experience making it easy to identify and correct only the unwanted changes to your SaaS data.
- **[Restore Environments in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_environments.htm&release=264.0.0&type=5)**  
    Restore environment data to the same environment for repairing data corruption or loss within an environment. You can also restore to different environments for testing or compliance purposes, such as validating production data in a sub-production instance before moving it back to production.
- **[Restore Read Only Fields in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_read_only.htm&release=264.0.0&type=5)**  
    In ServiceNow, specific fields can be set as read only by default. This is defined at the sys\_dictionary level.
- **[Restoring a ServiceNow Number Field's Original Number](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_number_field.htm&release=264.0.0&type=5)**  
    In ServiceNow, the value in the Number field is auto-generated. The value in this field can be manually changed.