---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb1158989283d660ee418f7deaf46c327d063ef74bb93ef2a4670a2c0440c2d6
title: Field Service Mobile Monthly Patch Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fieldservice_mobile_patch_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_mobile_patch_notes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ce7554984173b427c65fae0ad3cd1b433e00f0cf96b78cb005b3d550e8e05d4
description: View mobile patch notes for the Field Service mobile app for iOS and Android.
products:
  - Cross Cloud
release: "262"
---
# Field Service Mobile Monthly Patch Notes

View mobile patch notes for the Field Service mobile app for iOS and Android.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Flows in the Salesforce mobile app are moving to a native architecture. See [Boost Field Productivity with Native Filed Service Mobile Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_262_mobile_native.htm&release=262.0.0&type=5 "Flows in the Field Service Mobile app now run on native architecture to provide faster performance and stronger offline capabilities. Technicians get quicker load times, smoother navigation, and lower storage usage. Flow screens match the design of standard record forms for a consistent look across the app.") for more information.

## July '26

- iOS and Android (262.2)
    - Added support for more list view date filters, such as this week and this quarter.
    - Fixed an issue where a lookup field in Data Capture showed its selected value chip twice after it switched from read-only to editable.
    - Fixed an issue where bundled service appointments weren't sorted correctly.
    - Improved the experience for mobile workers who don't have the permissions needed for Agentforce actions.
    - Fixed an issue where a native mobile flow ended after the first screen because of an injected record ID input variable.
- iOS (262.2)
    - Fixed an issue where numeric fields in a mobile flow were compared as text in validation formulas, so some validations returned the wrong result.
    - Fixed an issue where an integer field in a mobile flow rejected decimal input instead of accepting and rounding it.
    - Fixed an issue where the time picker didn't respect the configured time interval in the new record edit view.
    - Fixed a crash that could happen when a record's detail data changed while the record was still loading.
    - Fixed several crashes affecting the widget service appointment, notifications, and tab navigation.
    - Fixed an issue where a native mobile flow didn't receive the user ID and parent ID input variables when it launched.
    - Fixed an issue where a native mobile flow sent empty fields as blank text instead of omitting them, which could misroute decisions that check for null values.
    - Fixed an issue where non-geospatial map actions didn't receive the parent work order ID.
- Android (262.2)
    - Fixed an issue where the selected record type wasn't applied when creating a record.
    - Fixed a crash that could happen when a dialog, such as signature capture, was dismissed while the app was in the background.
    - Fixed a crash that could happen when opening the service appointment map details.
    - Fixed a crash that could happen when opening the barcode scanner.
    - Fixed an issue where a required text field in a mobile flow accepted input that was only spaces or line breaks.
    - Fixed a crash that could happen when closing the NFC scanning screen.
    - Fixed a crash that could happen on the schedule map when the map view was too small to display.
    - Fixed a crash that could happen when leaving the home screen.
    - Fixed an issue where a native mobile flow sent empty fields as blank text instead of omitting them, which could misroute decisions that check for null values.
    - Fixed a crash that could happen after a feed post was completed.
    - Fixed a crash that could happen when viewing accounts that had empty fields.
    - Fixed an issue where capturing a photo could fail on devices without a camera app.
    - Fixed a crash that could happen when the location permissions prompt appeared.
    - Fixed an issue where taking a photo from the file picker could fail on devices without a camera app.
    - Fixed a crash that could happen when rendering a large PDF page.
    - Fixed a crash that could happen when the app relaunched on some Samsung devices.

## June '26

- iOS and Android (262.1)
    - Fixed an issue where the Pre-Work Brief Read Aloud button was hidden for mobile workers in non-English locales.
    - Fixed an issue where a record collection shown in a native mobile flow didn't render as a list and showed a single value instead.
    - Fixed a trending crash related to data groups.
- iOS (262.1)
    - Fixed an issue where toast and error messages were cut off, so longer messages now show up to four lines.
    - Fixed an issue where the app could get stuck on the splash screen at startup, and added automatic recovery.
    - Fixed an issue where certain repeated prompts couldn't be dismissed, so mobile workers can now close them.
    - Fixed a memory leak that could happen when a record view was closed before it finished loading, which could slow the app.
    - Fixed an issue where the Pre-Work Brief could show empty content without explanation when its AI-generated text didn't load.
    - Fixed an issue where the map showed an incorrect record count and duplicate points when only an ArcGIS layer was turned on.
    - Fixed an issue where map latitude and longitude values weren't captured in Data Capture unless the flow variable was a text type.
    - Fixed an issue where a component launched from a Geospatial quick action received only the record ID and not the map's location and other values.
    - Fixed an issue where mobile workers couldn't create a time sheet entry in some configurations.
    - Fixed an issue where the end of a Voice to Form recording could be cut off when it stopped.
    - Fixed an issue where Data Capture quick actions opened as a mobile flow instead of working as expected.
    - Fixed an issue where the app could freeze while navigating a work order, caused by a deadlock in location handling.
    - Fixed an issue where images selected in a native mobile flow file upload didn't sync to the record.
    - Fixed an issue where the Appointment Assistant URL wasn't generated when the Update Status action had a default value of Enroute.
    - Fixed an issue where mobile workers using larger text sizes couldn't submit a Voice to Form transcript because taps went to the form behind it.
    - Fixed an issue where Opportunity records in a custom list view showed a Try again error.
    - Fixed an issue where a custom list view showed a network error right after the app launched.
    - Fixed an issue where the app could stay offline and not reconnect automatically after the connection recovered.
    - Fixed an issue where map pins could make the app hang because the pin label was resized repeatedly.
- Android (262.1)
    - Fixed a crash that could happen when a background data sync didn't stop in time.
    - Fixed an issue where tapping Back or Close caused an error while scanning a pending serialized product.
    - Fixed an issue where the Pre-Work Brief showed a generic error when offline; it now shows a clear "Brief not available offline" message with no retry button.
    - Fixed a crash that could happen on the schedule screen.
    - Fixed a crash that could happen when leaving the home screen.
    - Fixed a crash that could happen when loading a PDF page.
    - Fixed a crash that could happen when opening a PDF.
    - Fixed an issue where numbered lists in a mobile flow appeared as bullet points.
    - Fixed a crash that could happen when tapping the call icon on a device with no phone dialer app.
    - Fixed an issue where a non-required picklist showed an incorrect default value when creating a resource absence or time sheet entry.
    - Fixed an issue where uploading a file from a Lightning web component failed with a read error on some Samsung Galaxy Tab Active devices.
    - Fixed a crash that could happen at login in some configurations.
    - Fixed an issue where links in Display Text appeared in the body text color instead of the standard link blue.
    - Fixed a crash that could happen when opening the feed.
    - Fixed an issue where the search bar didn't appear in a custom list view.

## May '26

- iOS (260.3)
    - Fixed an issue where opening a work plan could sometimes open a different work plan.
    - Fixed an issue where the app got stuck on a loading spinner when mobile workers tapped a Knowledge Article attached to a work order on devices running iOS 26.x.
    - Fixed an issue where the Product Requests list could crash while scrolling quickly through more than 50 requests after a data reload, because the table tried to render a row for a section that no longer existed.
    - Fixed an issue where the app could get stuck on the splash screen after a failed Lightning runtime bootstrap, requiring mobile workers to force-quit and reinstall; the app now detects the condition and automatically recovers on the next launch.
- Android (260.3)
    - Fixed an issue where clearing app storage from Android system settings while logged out redirected mobile workers to the Field Service login page and prevented them from returning to system settings.
    - Fixed an issue where the app could crash during startup when a quick action fragment wasn't fully attached before the session was ready.
    - Fixed an issue where tapping a deep link to a Salesforce record on an unauthenticated device launched the app but didn't show the login screen, leaving the app unresponsive.
    - Fixed an issue where the app crashed when launching a quick action that tried to open a flow before the activity result launcher was registered.
    - Fixed an issue where deep links could crash the app because the navigation container wasn't ready when the link was processed.
    - Fixed an issue where the service appointment card could crash the app when the map was initialized before the card finished rendering.
    - Fixed an issue where the app could crash in the Settings screen when the fragment view was accessed outside its valid lifecycle window.
    - Fixed an issue where a lookup field value in a quick action form could disappear after about a minute without any user interaction.
    - Fixed an issue where the Products Consumed screen could crash when the product list updated while mobile workers were viewing it.
    - Fixed an issue where a service document dialog could crash if it tried to appear after the hosting screen was already closed.
    - Fixed an issue where submitting an NPS survey could crash the app in certain conditions.
    - Fixed an issue where the app could crash when launching a quick action because the activity launcher wasn't registered in time.
    - Fixed an issue where Voice to Form failed immediately with an error for mobile workers whose device language wasn't set to English (US), even when their language was available for offline speech recognition.
    - Fixed an issue where the app could get stuck on the splash screen after a failed Lightning runtime bootstrap, requiring mobile workers to force-quit and reinstall; the app now detects the condition and automatically recovers on the next launch.
    - Fixed an issue where offline flows could intermittently create duplicate records during bulk record creation.
    - Improved the reliability of offline data prefetch for orgs affected by a Lightning component rendering edge case that could cause a stack overflow.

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