---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39142586413bbf3d5bc73a1f056b1b12dcca2b928594ca526ead3a4e641d2e81
title: CSS Overrides Migration for the Record List Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-list-view-header-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-list-view-header-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f63461646dd147ae4f44be9c0c25ea796a2bcbd76afcce4a30fe1d6f727ea596
products:
  - Experiences
---



# CSS Overrides Migration for the Record List Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## List View Button Bar

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceListViewManagerHeader .forceListViewManagerButtonBar`|`.forceListViewManagerHeader force-list-view-manager-button-bar`|

## List View Button Bar Buttons

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceListViewManagerHeader .forceListViewManagerButtonBar button`|`.forceListViewManagerHeader force-list-view-manager-button-bar button`|

## List View Status Information

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceListViewManagerHeader .test-listViewStatusInfo`|`.forceListViewManagerHeader force-list-view-manager-status-info`|

## Picker Trigger Link

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceListViewManagerHeader .triggerLink`|`.forceListViewManagerHeader .triggerLink .slds-button`|

