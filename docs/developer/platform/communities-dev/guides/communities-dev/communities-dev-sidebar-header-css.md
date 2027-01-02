---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a20f99307a6e9468b2c309a49bb73f44279516f13dac180d6aaa5c97376cc7a3
title: CSS Overrides Migration for the Embedded Service Sidebar Header Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-sidebar-header-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sidebar-header-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944fe8ae0e711d6862af519ef58ef446fc95c4e70a028478221663fec8a3504b
products:
  - Experiences
---

# CSS Overrides Migration for the Embedded Service Sidebar Header Component

If you plan to continue using custom CSS overrides, migrate them forward after you update the template.

This topic identifies selector changes.

**note:** -   Use custom CSS sparingly since template updates don’t always support customizations.
-   Custom CSS is now shared across all your site pages. If you used custom CSS for Login pages, copy it and close the CSS editor. Then navigate to a non-Login page, reopen the editor, and add the custom CSS.

## Header Background Color

|Previous Selector|New Selector|
|-----------------|------------|
|`.sidebarHeader { background-color: #aaa; }`|`.embeddedServiceSidebar.sidebarHeader { background-color:#aaa; }`|

