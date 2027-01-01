---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68fa260fb30f38bf76c70f111c21b2a8c72c1de7828dcf37b98e5ce6debc280
title: Sync Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_high_level_sync_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_high_level_sync_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94215d3defa582aeebad5d2668394846bd9f88675a771cdc8334201a9524c180
description: Learn how the Consumer Goods Cloud offline mobile app syncs data between mobile devices and Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Sync Process

Learn how the Consumer Goods Cloud offline mobile app syncs data between mobile devices and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

When you launch the Consumer Goods Cloud offline mobile app, it verifies the connectivity to Salesforce and authenticates the user. During the sync process, modified data is uploaded from a device to Salesforce and only the required data is downloaded from Salesforce.

Field reps can manually initiate a sync. The manual sync options are:

- Sync: Verifies the modified records and syncs the data.
- First-Sync-of-Day: Clears the synced data that is no longer required on a mobile device and syncs records based on record IDs. You can use the CANCEL option to cancel the initiated synchronization process.

Use the Sync Configuration page of the Sync Management app to configure sync options.

- Background Sync: Initiates background sync by configuring a timer. The options to configure a background sync are:
    - Complete Sync: Syncs the records of tracked objects.
    - Upload Only: Ensures that data is only uploaded.
    - Deactivated: Ensures that the auto background sync isn’t initiated. Field reps can manually initiate the sync by tapping the Sync icon in the mobile app.
- Initial Sync: Syncs tracked objects, named fetched trees (NFTs), Runtime Artifacts (RTAs), and metadata and is triggered when you start the Sync Management app for the first time.
- On-Demand Sync: Syncs tracked objects, NFTs, and uploads the changes in the upload queue. Business Logic calls trigger this sync.
- Sync On Resume: Executes the last incomplete sync attempt and is triggered when mobile devices are connected to the network. Syncs tracked objects.
- Sync On Startup: Syncs the schema and RTAs whenever the Consumer Goods Cloud offline mobile app is launched. You can opt to sync tracked objects and NFTs.

Configuration and sync options impact the Consumer Goods Cloud offline mobile app. During sync processes, visual indicators on the Consumer Goods Cloud offline mobile app show detailed progress of each sync action. After First-Sync-of-Day sync is initiated, user interaction is blocked until the sync is completed.

- **[Components of the Sync Process](https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_process.htm&release=264.0.0&type=5)**  
    Configure the sync process using the Sync Management app.
- **[Initiate a Sync Process](https://help.salesforce.com/s/articleView?id=ind.se_task_steps_sync_process.htm&release=264.0.0&type=5)**  
    Initiate a sync process for the Consumer Goods offline mobile app, including the Initial Sync performed after installation.
- **[Monitor Sync Progress](https://help.salesforce.com/s/articleView?id=ind.se_concept_user_interface_sync_process.htm&release=264.0.0&type=5)**  
    View sync progress and connectivity status on the Sync page of the Consumer Goods mobile app.