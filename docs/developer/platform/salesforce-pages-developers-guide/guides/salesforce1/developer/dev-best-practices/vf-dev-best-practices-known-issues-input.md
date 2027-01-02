---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa51bd542dd266b78b62ab23dd91005194202be4ab5594ab3df4a61ea45529e3
title: Input Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-known-issues-input.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-known-issues-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2e7dc3f607eb80ef0b8338424aa03f2254f1cc6c71cbb6f6a2a31ce1d9d4686
products:
  - Salesforce Platform
---

# Input Issues

Input issues affect how users enter information using input fields and selectors in the Salesforce mobile app.

|Issue|Solution|
|-----|--------|
|A Visualforce page accessed by a list button using a URL content source displays improper styling for input selectors. For example, input date fields display a calendar with white-on-white dates. This issue is exclusive to Salesforce for Android.|Convert the list view URL button to a list view button with a Visualforce page content source, a Visualforce tab, or a Visualforce action.|
|The iOS native input controls remain on the screen if a user taps into an input field then the header back arrow with those controls still activated. The input controls can also reappear unexpectedly when navigating to other pages. This issue is exclusive to Salesforce for iOS.|Ensure that input controls are closed before navigating in the Salesforce mobile app.|
|Visualforce input field freezes or doesn’t allow input after a long press in the field. A user could long press to copy and paste, make a selection, or change cursor position. This issue is exclusive to Salesforce for iOS.|Add the following line of JavaScript to the bottom of the Visualforce page: `window.onkeydown=function(){window.focus();}`|

