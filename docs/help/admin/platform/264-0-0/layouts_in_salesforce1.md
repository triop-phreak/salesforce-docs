---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1a73dbb390373f6369595f5dba5074d03171fc0ae249b7e24840bb88ea05343
title: How Page Layouts Work in the Salesforce Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_in_salesforce1.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_in_salesforce1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5cf417346a5fa98d09d158267e16eb6063ddb46e3d320d87f52df0534eaa745
description: Use the enhanced page layout editor to customize the layout of an object’s record detail pages, configure actions, and adjust which fields and related lists appear in the Salesforce mobile app.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# How Page Layouts Work in the Salesforce Mobile App

Use the enhanced page layout editor to customize the layout of an object’s record detail pages, configure actions, and adjust which fields and related lists appear in the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except Database.com</td></tr></tbody></table>

In the Salesforce mobile app, page layouts drive these areas of the mobile experience.

- Record Related Information and Detail Pages—When you view a record in the mobile app, you see the fields, Visualforce pages, and related lists that are based on the record type and the user’s profile. Related lists show up as single-line cards containing the name of the page or related list. Tapping the related list card displays its details.
- Actions—Actions in the Salesforce Mobile and Lightning Experience Actions section of a page layout appear in the action bar and action menu on the object’s record pages.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example Here are the record details, related lists, and action menu for a sample account, Edge Communications:

![Record detail, related information, and action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/admin_page_layout_howtheywork3fer_v5.png)

- **[Tips for Optimizing Page Layouts for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=platform.layouts_optimizing_for_mobile_tips.htm&release=264.0.0&type=5)**  
    Here are some tips and tricks for making your existing page layouts more mobile-friendly.