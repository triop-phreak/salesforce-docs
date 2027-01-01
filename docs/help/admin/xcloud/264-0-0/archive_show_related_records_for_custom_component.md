---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c660d66338b3bcc4b2e2ff2dead80c939f150daf64159b8df04722a6810539c6
title: Archived Related Records on Lightning Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_show_related_records_for_custom_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_show_related_records_for_custom_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae69a28675e205fa5c2ca518725215472a1f93cdec6ffcd13dae5b5bb1bfcfab
description: The Archive component shows archived child records, such as Cases, on a parent record, such as an Asset, by using the context of the Lightning record page where you place it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archived Related Records on Lightning Record Pages

The Archive component shows archived child records, such as Cases, on a parent record, such as an Asset, by using the context of the Lightning record page where you place it.

## How the Archive Component Receives Record Context

In the Archive managed package widget (`OB_Archiver:customListRelatedRecordsArchivedWidget`), developers could pass a custom record ID and specify related objects. The Salesforce Archive 2.0 component (`runtime_platform_trustedservicesarchive:listRelatedRecordsArchivedWidget`) doesn't accept a custom record ID. This restriction is intentional. Users can view archived records only for Salesforce records they're authorized to access.

The Archive component receives its record context from the Lightning record page where you place it. You can't pass a record ID to it as an attribute. To keep archived data secure, the component stays tied to a Lightning record page that the user is authorized to access. Users need the Archive View Archived Records permission set. They don't need the Archive Admin permission set. For all prerequisites, see [Create a Lightning Record Page for Archived Child Records](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_record_page_for_archived_records.htm&release=264.0.0&type=5 "Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If a user without the Archive View Archived Records permission set loads the Archive component, a `system.security.NoAccessException` error appears. Assign the permission set to the user to resolve it.

Place the component directly on the record page. Don't add it inside a custom Aura component or Lightning web component. In a custom Aura component or Lightning web component, the Archive component doesn't receive record context.

## Choose an Archive Component

Choose one of the two predefined Archive components.

- **Archive Single Objects:** To select one archived related object for customized display, use the predefined Archive Single Objects component.
- **Archive Multiple Objects:** To select up to 10 archived related objects and configure the order in which they appear, use the predefined Archive Multiple Objects component. All records of a specific archived related object appear in a collapsible component. The component expands the first three selected objects by default.

## Options for Placing the Archive Component on Record Pages

Standard record navigation can't open a specific record page by name. It chooses the page based on the app, record type, and profile that you activate the page for. Choose one of these options.

- Add an Archive tab to your existing record page. Place the Archive Multiple Objects component in the tab. Your existing page layout stays the same.
- Create a dedicated Archive record page. Activate it for the object, app, record type, and profile that your users work in. Users with that assignment see the Archive record page when they open a record.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important A dedicated Archive record page may affect other users who share the same app, record type, and profile assignment.

To create a dedicated page, see [Create a Lightning Record Page for Archived Child Records](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_record_page_for_archived_records.htm&release=264.0.0&type=5 "Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset."). To add the component to a tab on an existing page, see [Add the Archive Component to Lightning Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_archive_widget_to_lightning_pages.htm&release=264.0.0&type=5 "Add an Archive component to Lightning Experience record pages by using one of these procedures.").

## Update a Custom Component That Opens Archive

If a custom Aura component or Lightning web component opens a wrapper component and passes a parent record ID, change it to open the standard record page instead.

![Open the Parent Record in a Console Subtab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Open the Parent Record in a Console Subtab

This Lightning web component (LWC) example uses the Lightning Workspace API to open the parent record in a console subtab. It works only in a Lightning console app. Replace `Asset` with the API name of your parent object.

```
import { LightningElement, wire } from 'lwc';
import { openSubtab, getTabInfo, EnclosingTabId } from 'lightning/platformWorkspaceApi';

export default class OpenArchive extends LightningElement {
  @wire(EnclosingTabId) enclosingTabId;

  async openArchive(parentRecordId) {
    const tabId = this.enclosingTabId.data;
    if (!tabId) {
      throw new Error('No enclosing console tab');
    }
    const tabInfo = await getTabInfo(tabId);
    const parentTabId = tabInfo.parentTabId || tabId;

    await openSubtab(parentTabId, {
      pageReference: {
        type: 'standard__recordPage',
        attributes: {
          recordId: parentRecordId,
          objectApiName: 'Asset',
          actionName: 'view'
        }
      },
      focus: true
    });
  }
}
```

Salesforce then picks the active record page from your assignments and passes the record context to the Archive component.

## Limitations of the Archive Component on Record Pages

The Archive component on a record page works differently from the managed package widget in these ways.

- You can't pass a custom or arbitrary record ID to the Archive component.
- Unlike the Archive managed package widget, the Archive component doesn't accept manually supplied object parameters.
- You can't open Archive Search with filters already filled in.