---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98534b83c67662d70f6ae3ded68e2bdb9c961c4ec8feef11713b13cbac13e3e0
title: Create a Lightning Record Page for Archived Child Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_create_record_page_for_archived_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_create_record_page_for_archived_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2533eb992aca8aeafeee5138d422e136c99ac400405dc9d90c54f63f615b09ee
description: Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Lightning Record Page for Archived Child Records

Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset.

- Users who view archived records have the Archive View Archived Records permission set. They don't need the Archive Admin permission set.
- The parent object and the archived child objects that you want to display have their organization-wide default set to Public Read Only. Alternatively, use Archive Component Restriction Rules to control which records users can see.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Archive component respects sharing rules. Archive permission sets and Public Read Only are in addition to, not a replacement for, your production object permissions.

The Archive component receives its record context from the Lightning record page where you place it, so it doesn't accept a custom record ID. For details, see [Archived Related Records on Lightning Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_show_related_records_for_custom_component.htm&release=264.0.0&type=5 "The Archive component shows archived child records, such as Cases, on a parent record, such as an Asset, by using the context of the Lightning record page where you place it.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Place the Archive component directly on the Lightning record page. Don't embed it inside a custom Aura component or a custom Lightning web component (LWC). Embedding the component in either one doesn't supply the record context it needs, so the component fails to load the parent record's archived data.

To add the component to a tab on an existing page instead, see [Add the Archive Component to Lightning Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_archive_widget_to_lightning_pages.htm&release=264.0.0&type=5 "Add an Archive component to Lightning Experience record pages by using one of these procedures.").

1. From Setup, open **Object Manager** and select the parent object, such as Asset.
2. Click **Lightning Record Pages**, and then click **New**.
3. Select **Record Page** and name the page, for example, Archive Asset Viewer.
4. Select a one-column layout.
5. In Lightning App Builder, drag the Archive Single Objects or Archive Multiple Objects component onto the page.
6. Select the child objects to display, such as Case.
7. Save the page.
8. Click **Activate**.
9. Assign the page by app, record type, and profile. Select the Lightning console app that your users work in. Then save the assignment.
    
    Salesforce uses these assignments to decide which record page to display.
10. Open a record of the parent object, for example `/lightning/r/Asset/RECORD_ID/view`.
11. Verify these results.
    1. The custom record page appears, and the Archive component loads with the record context.
    2. Archived child records, such as Cases, are listed.
    3. The user has the Archive View Archived Records permission set, and the objects are set to Public Read Only or covered by Archive Component Restriction Rules.

Users with the matching assignment see archived child records on the parent record. The page supplies the record context, so users see only records they're authorized to access.