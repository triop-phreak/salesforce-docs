---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b23e36076b59e94576e39fdf008d9e2cb085eb098e3d0fe88f349120842a7f
title: Navigation Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-navigation.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2df6307e778928473b81a892189de39883ac226daf315b7194676a3275b5f046
products:
  - Salesforce Platform
---

# Navigation Issues

These issues prevent users from navigating to certain pages in the Salesforce mobile app.

|Issue|Solution|
|-----|--------|
|Visualforce tabs load the landing page after a user navigates away.|Allow the page to fully load before switching apps or selecting another tab, or select the Visualforce page tab again.|
|Users may see a blank page when returning to a Canvas page after switching between apps.|Reload the Canvas app.|
|If a publisher action makes a navigation call to a file record with the `sforce.one.navigateToSObject` function, the file preview window may close before displaying the file. This issue happens because the `publisher.close` method fires before the navigation call to the file record. This issue is exclusive to Salesforce for iOS.|Do not use the `publisher.close` call before navigating to a file record. Users must manually close the publisher action window after they’re done working with the file record.|
|The record type selection page may appear incorrectly when the user force quits the app from the correct version of the record type selection page. This issue is exclusive to Salesforce for iOS.|Navigate back to the object home page and tap **New** again. If the issue persists, clear the app cache or log out to reset the behavior.|
|"Sorry to Interrupt" error appears when using custom Visualforce pages that navigate to object home pages on an iPad. After the error appears, no other navigation calls work on the page until the device cache is cleared.|Clear the cache.|
|Navigating to a note record by ID from a Visualforce page using the `sforce.one` navigation library and then tapping Cancel or Save causes looping. If this navigation method is called from a Visualforce action on a record detail page, then the **Cancel**, **Save**, and **Back** buttons might return to a blank record detail page.|There is no direct workaround. Force quit and relaunch the app.|
|The view state POST request is stored in the Salesforce mobile app navigation history. If a user submits a view state form, navigates to another Visualforce page, and then clicks the back button, the POST request is served again. This issue creates duplicate records in Salesforce for iOS and causes an error in the browser app.|There is no known workaround.|

