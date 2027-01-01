---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7f1336b9e0466113830188bc972159184f9b28707d907bf2054c81924844e5b
title: XOM Administration Panel Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_administration_panel_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_administration_panel_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f93ee3933ef9fbc02b32345d346b445b619530361217ba1ae8c3a9bf9b33d724
description: The XOM Administration Panel allows you to control many aspects of Industries Order Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# XOM Administration Panel Options

The XOM Administration Panel allows you to control many aspects of Industries Order Management.

Click a button to the right of an option to launch a process.![The XOM Admin panel, with nothing selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-_xom-_admin-_238-plus.png)

- CPQ/ORDER MANAGEMENT INTERFACE STATUS
    
    This option configures several interfaces and custom class implementations. Click the appropriate button after installing OM or OM Plus, or after upgrading from an earlier version to Winter '20 (v. 107) or later.
- APPLY RECORD TYPES AND PAGE LAYOUT ASSIGNMENTS
    
    This option configures (or restores) Record Types visibility and Page Layouts for Vlocity XOM. For details, see [Applying Record Types and Page Layout Assignments for OM Summer '19](https://help.salesforce.com/s/articleView?id=ind.comms_t_applying_record_types_and_page_layout_assignments_for_om_fall19_andlater_102141.htm&release=264.0.0&type=5 "When you install Industries Order Management, you must apply record types and page layout assignments. Doing so configures or restores Order Management record type visibility and page layouts.")
- CHECK OM PLUS ENVIRONMENT STATUS: Only available with an OM Plus setup
    
    This option checks your OM Plus setup at a high level and displays a report. The process verifies whether OM Plus is connected properly to Salesforce, and that all the nodes are running and stable. You can also configure the Status Job. See [Configuring or Running the OM Plus Status Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_or_running_the_om_plus_status_job_242133.htm&release=264.0.0&type=5 "The OM Plus Status job checks that OM Plus components are running and properly connected to Salesforce. If the job finds that OM Plus is offline, then it sets the status appropriately and new orders are placed in a queue.")
- SYNCHRONIZE CATALOG WITH OM PLUS: Only available with an OM Plus setup.
    
    ![Catalog Synchronization job running and complete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-catsync.png)This option opens the **Catalog Synchronization** window, which automatically synchronizes the Vlocity Catalog with Order Management Plus. If there is a background synchronization job already in progress, the UI displays a message to let you know that a catalog sync job is running.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note User objects have many fields that don't need to be synced, and are therefore ignored by this action. Only the following fields on user objects are synced:
    
    - Time Zone
    - Global Key
    - First Name
    - Last Name
    - Username
- DELETE SYNC DELTA OBJECTS and GENERATE SYNC DELTA OBJECTS: Only available with an OM Plus setup and if the delta tracking trigger is active.
    
    Sync Delta Objects: When the delta tracking trigger is active, then any changes it tracks are captured as Sync Delta Objects in Salesforce. Those objects are automatically deleted after every synchronization with AWS. When more changes occur, then new Sync Delta Objects are captured.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note Administrators can define the amount of time that should pass before records in the Delta Sync table are automatically synced. This amount of time is defined in the OMPLCatalogSyncScheduledJobDelayMins setting. If the setting is empty or 0 then there will be no automatic syn
    
    - DELETE SYNC DELTA OBJECTS: This option allows you manually delete any Sync Delta Objects that were created since the last sync with AWS. Note: If you delete the Sync Delta Objects, you cannot regenerate them again without regenerating them for the entire catalog. That is, every change you've ever made.
    - GENERATE SYNC DELTA OBJECTS: This option regenerates Sync Delta Objects for the whole catalog. That is, it creates a Sync Delta Object for every change since the beginning of the catalog. Doing this can be helpful if the catalog was migrated from a different org and an initial load into AWS is required. Generate Sync Delta Objects works in two modes:
        
        - SYNCHRONOUS: If the total catalog object count is less than 50K. In this case, batches of 300 catalog objects deltas are generated.
        - ASYNCHRONOUS: If the total catalog object count is more than 50K. In this case, sync delta objects are generated in batches.
- GENERATE GLOBAL KEYS: Only available with an OM Plus setup.
    
    This option ensures that all catalog records have a Global key. Global keys are mandatory with an OM Plus setup. If a record doesn't have a Global key, then that record will not be loaded into AWS.
- SCHEDULE FUTURE-DATED TASKS JOB: Only available with an OM Standard setup.
    
    This option schedules (or stops) a job that checks for any orchestration items that have been set to be processed later. For example, an item that is set to be processed at the end of the month.
    
    If you stop the job, then any items that were already scheduled to be processed will still be processed, but any new jobs will not. For more details, see: [Set a Future Time for OM to Process an Orchestration Item](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_a_future_time_for_om_to_process_an_orchestration_item_232269.htm&release=264.0.0&type=5 "Edit the Process After field on any callout or auto task Orchestration Item definition to have OM process that item at a specified time, rather than as soon as any prerequisite items have completed. For example, you can delay billing or cancellation of a service until the end of the month.")
- CREATE VLOCITY DATARAPTOR BUNDLES FOR THOR SYNC: Only available with an OM Plus setup.
    
    This option creates, or recreates, Vlocity DataRaptor Bundles for AWS - Salesforce integration.
- UPDATE ORCHESTRATION QUEUES COUNTERS:
    
    This option runs a maintenance job to update the number of ready orchestration Items assigned to Orchestration Queues.
    
    _Note: This maintenance is done automatically in releases after Winter 2018._
    
    The Number of orchestration items in the Ready state assigned to an Orchestration Queue object: `(OrchestrationQueueId_c}}lookup field on orch item)` is stored in `{{Items Count}}field (fieldname = {{Replicas_c)`
    
    This job must be run in case the Items Count in the Orchestration Queue becomes out of sync with the number of Ready Orchestration Items associated with the Queue.
- MANAGE ENCRYPTION KEYS: Only available with an OM Plus setup
    
    This option opens the Change Encryption Keys Page where you can regenerate all the keys used for data-at-rest and data-in-transit in Order Management Plus.
- SCHEDULE JEOPARDY MANAGEMENT JOB: Only available with an OM Standard setup
    
    This option schedules a Jeopardy Management Job using intervalMins defined in XOMSetup custom settings.
    
    Batch Job periodically recalculates Due Dates for plans with overdue Orchestration Items. You can set the period for job runs in the Custom Settings (go to **XOM Setup**, then **SchedulerJobTimeIntervalMins**).
    
    The default Job is scheduled by the XOMPostInstall procedure, such as a package install or upgrade, and is triggered daily at midnight by default. If SchedulerJobTimeIntervalMins is changed, then you must use the **SCHEDULE JEOPARDY MANAGEMENT** job to reschedule the Batch Job.
- SCHEDULE ORCHESTRATION RECOVERY JOB: Only available with an OM Standard setup
    
    This option allows you to schedule an Orchestration Recovery Job to execute periodically. The period is defined in XOMSetup custom settings as `OrchestrationRecoveryWaitPeriodMins`.
- ORCHESTRATION DATA PURGE JOB: Only available with an OM Standard setup
    
    This option lets you check the status of the purge job, or start or stop the job. See [Order Management Standard: Settings for Automatic Purging of Orchestration Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardautomatic_purging_of_orchestration_data_240173.htm&release=264.0.0&type=5 "Administrators in OM Standard can schedule jobs in Order Management to automatically purge old orchestration data from the records. You can set how often the data is purged, how old data should be before being purged, and other details.")
- MANAGE SECRETS: Only available with an OM Plus setup
    
    This option allows you to add, edit, or delete your project-specific secrets. See [OM Plus: Manage Secrets](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusmanage_secrets_240957.htm&release=264.0.0&type=5 "With OM Plus, you can view and edit custom secrets directly from the XOM Administration page. For security reasons, you can't actually see the values of the secrets, but you can delete them and replace them with new values.")