---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 600ff61b74d9b6ab9075a8f3d630cbf4a36197b0f79ab8bf9939fe3eb3d43147
title: Field Service Mobile Monthly Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fieldservice_mobile_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_mobile_updates.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9789426a18f8be1f7e2232d44264eb014f5f6a019a7d08656e835b246d763577
description: Field Service mobile app patch notes for iOS and Android.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Field Service Mobile Monthly Updates

Field Service mobile app patch notes for iOS and Android.

## March '26

- iOS and Android (260.2)
    - Fixed an issue where fetching files by 15-character ID didn’t return the correct Content Version through the data layer.
- iOS (260.2)
    - Fixed an issue where the service document card didn’t refresh after mobile workers generated a new document until they closed and reopened the work order.
    - Fixed an issue where opening a service appointment could freeze the work overview when larger text was enabled in system settings, until mobile workers force-closed the app.
    - Fixed an issue where the service report card didn’t show Generating or Created after mobile workers completed the flow until they refreshed the work overview.
    - Fixed an issue where the app could crash when logging out with multiple users on the device.
    - Fixed an issue where Product Consumed search could crash while typing some queries because highlight ranges didn’t match Unicode versions.
    - Fixed an issue where creating a Product Request from Inventory didn’t open the new record after save when the modern inventory carousel experience was enabled.
    - Fixed an issue where the Product Request Line Item **+** action was missing on the Product Request overview.
    - Fixed an issue where voice-to-form left the microphone active after you dismissed the modal while it was still listening.
    - Fixed an issue where completing many work steps in quick succession showed a large burst of toast messages.
- Android (260.2)
    - Fixed an issue where product search, product consume search, and products required were much slower when the Data SDK was enabled, especially with multi-location and large catalogs.
    - Fixed an issue where the Feed integration could still initialize during startup before remote settings finished loading, which could cause slow startup or ANRs when Feed was off.
    - Fixed an issue where Product Transfers failed to load with the Data SDK on when pending transfers existed.
    - Fixed an issue where the Play Store rating prompt on the work overview could crash the app if it tried to show after state was saved.
    - Fixed an issue where the profile screen opened much slower with the Data SDK on.
    - Fixed an issue where the service report card didn’t show Generating or Created after you finished the flow until you refreshed, on certain work overview layouts.
    - Added a supported path for data layer integrations to run certain record create and update calls without waiting on the pending offline queue.
    - Fixed an issue where the app could crash during startup while restoring navigation to the Schedule tab.
    - Fixed an issue where the app could crash on launch if the offline database file was invalid or corrupted.
    - Fixed an issue where Standby mode still collected location in the background after a user sent the app to the background.
    - Fixed an issue where date-time fields wouldn’t accept 12:00 AM and could clear existing 12:00 AM values when native record edit was enabled.
    - Fixed an issue where priming didn’t complete after login if users backgrounded during startup on Android 12 and later, because foreground service rules blocked the priming step.
    - Fixed an issue where completing many work steps in quick succession showed a large burst of toast messages.
    - Added analytics events for user session initialization start and completion so startup health can be tracked end to end.
    - Updated the embedded Lightning runtime (LSDK) for compatibility and maintenance fixes.

## February '26

- iOS and Android (260.1)
    - Improved the display of the GIS Maps introduction message after a data sync.
    - Addressed multiple issues related to work order line item data in service documents. .
- iOS (260.1)
    - Fixed an app crash when regaining network connectivity, improving stability during the OAuth token refresh process.
    - Fixed an issue where Update quick actions showed default values instead of the mobile worker’s existing data when offline.
    - Resolved an issue where cached data wasn’t cleared after logout.
    - Fixed the bottom tab menu drawing incorrectly when switching between apps.
    - Resolved the issue where the splash screen became stuck after recovering network connectivity.
    - Fixed an issue where swiping while Voice to Data Capture was active would result in a black screen.
    - Improved the performance for Voice to Form Record Edit and Voice to Data Capture.
    - Fixed the GIS introduction message from not displaying after data priming was complete.
- Android (260.1)
    - Improved Product Search performance when the Data SDK is active.
    - Fixed a crash related to Lightning Quick Actions after saving the app's state.
    - Resolved the "We hit a snag" error that occurred when correcting work order line item errors in a flow-invoked quick action.
    - Fixed app crashes in the Settings menu when no active session was found.
    - Fixed the missing Location filter button on the Product Consume search page, restoring mobile workers' ability to quickly narrow product searches.
    - Resolved Profile screen loading issues for Community users in offline mode.
    - Fixed incorrect error messages when creating new work order line items in offline mode.
    - Resolved Product Item related list loading issues in the Inventory tab while offline.
    - Fixed an issue where the app was unresponsive during data synchronization.

## December '25

- iOS and Android (258.3)
    - Fixed an issue where custom list view record details weren't available when the device was offline.
    - Fixed an issue where draft images were lost in low connectivity conditions and couldn't be recovered.
    - Fixed an issue where picklist showed incorrect values for different record types when creating resource absence records.
    - Fixed an issue where image uploads in Lightning Web Components couldn't be retried after failure.
- iOS (258.3)
    - Fixed an issue where clearing cached metadata cleared pending uploads.
    - Fixed an issue where Pre-work Brief information couldn't be manually refreshed using pull-to-refresh on the Work Order Overview tab.
    - Fixed an issue where feed tracking metrics needed enhancement for better analytics alignment.
    - Fixed an issue where work plans kept changing order in the sequence, disrupting workflow.
    - Fixed an issue where dependent picklists didn't populate with options on initial load when creating new records with default parent field values.
    - Fixed an issue where voice to form didn't work after closing and opening a form.
    - Fixed an issue where default values weren't displaying new records.
    - Fixed an issue where service report headers weren’t loading in localized text when opened through Flow with the Work Order Overview screen.
    - Fixed an issue where the inventory tab performance degraded after adding product consume functionality.
- Android (258.3)
    - Fixed an issue where the app crashed when navigating via deep links to the schedule.
    - Fixed an issue where the profile badge showing pending upload count was missing during file uploads.
    - Improved feed tracking metrics for better analytics alignment.
    - Fixed an issue where technicians couldn't add products required when partial quantity was available in van inventory.
    - Fixed an issue where Agentforce API errors caused the app to crash.
    - Fixed an issue where long text fields in Service Report Templates were truncated in preview.
    - Fixed an issue where NPS Survey wasn't triggering from the legacy work screen.
    - Improved internal logging when stuck on the splash screen.

## October '25

- iOS and Android (258.1)
    - Fixed bugs related to Performance Priming.
    - Fixed a bug where Data Capture forms didn’t load offline.
    - Fixed a bug where Data Capture quick actions didn’t load offline.
    - Fixed a bug where lookup fields cleared the local value upon searching for a value that doesn’t exist.
- iOS (258.1)
    - Fixed a bug where creating product request line items caused a crash while offline.
    - Fixed a bug where when searching for products, the product ID was displayed and not the product title.
    - Fixed a bug where images weren’t uploaded when using a Data Capture flow based on a template.
    - Fixed an issue when creating a new quote on a work order caused an error.
- Android (258.1)
    - Fixed a bug where the **Send** button in the Voice to Form bottom bar was hidden for long text.
    - Fixed a bug where the barcode scanner icon was missing from the scan in and scan out quick actions.
    - Fixed a bug where an empty overview was displayed when navigating from work order overview to the work order via the View Detail quick action.
    - Fixed a bug where deep links to create a service report using work order ID weren’t working.
    - Fixed a bug where users couldn't view newly uploaded images in offline mode.
    - Resolved an issue where handling a malformed deep link for login caused the app to crash.