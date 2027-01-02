---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38399377d5444a8eaa48dbb81bc5e92c97cd6645ec01b40ec30f8c137c4b870d
title: CSS Overrides Migration for the Record Banner Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-record-banner-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-record-banner-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04a04b2444744bdcf5182a69714879d4b6b5c03e288a7b6aed9d58995221429e
products:
  - Experiences
---



# CSS Overrides Migration for the Record Banner Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Detail Field Label

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityRecordHeadline .slds-text-heading-label-normal`|`.forceCommunityRecordHeadline .slds-form-element__label`|

## Detail Field Value

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityRecordHeadline .slds-text-body--regular`|`.forceCommunityRecordHeadline .slds-form-element__static`|

