---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f13e1b115aeaa66db78d35ee5576139275728efce3678bfdd7a1d0390e7825
title: Compact Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/compact_layout_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9273eb167c7028ac4c294516935f5d7b29a7b380b761e58dfe08cac1fcfc4406
description: A compact layout displays a record’s key fields at a glance in the Salesforce mobile app, Lightning Experience, and in the Outlook and Gmail integrations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Compact Layouts

A compact layout displays a record’s key fields at a glance in the Salesforce mobile app, Lightning Experience, and in the Outlook and Gmail integrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

Creating and customizing compact layouts for objects isn't required, because system defaults are provided out of the box. However, we recommend using compact layouts to put important fields into object record headers—and elsewhere—to help your users get the information they need quickly.

In the Salesforce mobile app, the fields that you assign to a compact layout appear in:

- An object record’s highlights area (shows up to ten fields)
- Expanded lookup cards on a record’s related information page (shows the first four fields)

In Lightning Experience, up to the first seven fields in a compact layout appear in the highlights panel of an object record. (On smaller screens, the highlights panel displays fewer fields.) When a user hovers over a lookup relationship field on the object record page, a highlights panel for that field also displays the first seven fields from the compact layout. Highlights panels display the first field from the compact layout at the top in an accented font.

![Compact Layouts in Lightning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/compact_layouts_in_lex.png)

In the Outlook and Gmail integrations, up to the first three fields in a compact layout appear for records related to an email or event.

As with page layouts, there are separate compact layouts for each object. By default, each object derives its record highlight fields, preview cards, and action-related feed items from the predefined set of fields in the object’s read-only, system default compact layout. You can create custom compact layouts on an object-by-object basis. After you create one or more custom compact layouts, you set one as the primary compact layout for the object. The primary compact layout is then used as the new default for that object.

If you have record types associated with an object, you can override the object’s primary compact layout and assign different compact layouts to some or all the record types. Each record type can have only one compact layout assigned to it.

Event and task compact layouts determine the fields that appear in the details section when you expand an activity in the activity timeline in Lightning Experience. When you change the compact layout for tasks in the activity timeline, you also impact the fields that show up in the highlights area on tasks, in tasks lists, and everywhere else the compact layout is used.

- **[Create Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&release=264.0.0&type=5)**  
    Use compact layouts to customize the fields that display for object records when viewed in the Salesforce mobile app and Lightning Experience.
- **[Assign Compact Layouts to Record Types](https://help.salesforce.com/s/articleView?id=platform.compact_layout_assign.htm&release=264.0.0&type=5)**  
    As with page layouts, there are separate compact layouts for each object. By default, each object derives its record highlight fields, preview cards, and action-related feed items from the predefined set of fields in the object’s read-only, system default compact layout. You can create custom compact layouts on an object-by-object basis. After you create one or more custom compact layouts, you set one as the primary compact layout for the object. The primary compact layout is then used as the new default for that object.
- **[Compact Layout Limitations and Considerations](https://help.salesforce.com/s/articleView?id=platform.compact_layout_notes.htm&release=264.0.0&type=5)**  
    Keep these limitations and considerations in mind when using compact layouts.

#### See Also

- [Activity Timeline Customization Considerations](https://help.salesforce.com/s/articleView?id=sales.activity_timeline_customization_considerations_lex.htm&type=5&language=en_US)