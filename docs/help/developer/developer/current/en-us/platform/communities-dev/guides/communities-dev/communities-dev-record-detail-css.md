---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f1293af4b98eb51dd13bd499e74e0d565c72a5c13bedf039e27cfa3d3ce5142
title: CSS Overrides Migration for the Record Detail Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-record-detail-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-record-detail-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baac972b879514108f8f67785b6f8590d2cec7bfda25ad03c9738a6a18574ce0
products:
  - Experiences
---



# CSS Overrides Migration for the Record Detail Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Form Element Separator

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityRecordDetail .slds-form-element__control .slds-form-element_separator`|`.forceCommunityRecordDetail .slds-form-element_separator`|

