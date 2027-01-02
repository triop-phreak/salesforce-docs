---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f2f23f385bc295ca58c7ed849079ab6223eb78b3501bd15ff39b3ba3cae345f
title: CSS Overrides Migration for the Record Related List Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-record-related-list-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-record-related-list-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 501ed0188949e0304cfbb3db001ab1ef00b28bc50611a38e24bd6f538742f2d0
products:
  - Experiences
---



# CSS Overrides Migration for the Record Related List Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.


This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.


## Detail Field Label

|Previous Selector|New Selector|
|-----------------|------------|
|`.forceCommunityRelatedRecords .slds-card__header-link .slds-text-heading--small`|`.forceCommunityRelatedRecords .slds-card__header-title`|

