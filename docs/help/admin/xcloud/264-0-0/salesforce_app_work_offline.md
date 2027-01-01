---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cc919bee32071c4cfbcc57e7dc8bd7f78339a9171e911f4b7da13b869b6638c
title: Create, Edit, and Delete Records in the Salesforce Mobile App While Online or Offline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_work_offline.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_work_offline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e839ef54a01655f91ad4604277da564f73ef3a846d77279c1923208bdbb7967
description: Whether online or offline, Salesforce mobile app users can create, edit, and delete records and monitor changes from the Pending Changes page. The Salesforce mobile app automatically syncs those pending changes to Salesforce and warns the user if there are conflicts to be resolved.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Create, Edit, and Delete Records in the Salesforce Mobile App While Online or Offline

Whether online or offline, Salesforce mobile app users can create, edit, and delete records and monitor changes from the Pending Changes page. The Salesforce mobile app automatically syncs those pending changes to Salesforce and warns the user if there are conflicts to be resolved.

## Keep Track of Updates

Users can monitor all changes made while online or offline from the Pending Changes page. This page is available from the profile menu.

![Pending Changes on the Salesforce App Navigation Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/mobile_profile_menu_pending_changes.png)

## Understanding the Status of Updates

To help users monitor the status of changes made while online or offline, visual indicators display in several places in the Salesforce mobile app, including the Pending Changes page, object home pages, and in the highlights area on updated records.

- The success icon ![Green Sash](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/s1_edit_offline_green_arrow.png) indicates that there are no conflicts to changes made while online or offline. Records disappear from the Pending Changes page after successfully syncing to Salesforce.
- The conflict icon![Orange Sash](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/s1_edit_offline_orange_arrow.png) indicates that there are conflicts to changes that must be resolved.
    
    - If the changes are made while online, the conflict icon appears immediately to indicate that there are conflicts.
    - If the changes are made while offline, the conflict icon appears when network connectivity is restored to indicate that there are conflicts.
    
    Pending changes contain conflicts for several possible reasons:
    
    - Validation rule error
    - Apex trigger error
    - Workflow rule error
    - Duplicate rule error
    
    If users encounter conflicts when saving a record, whether online or offline, they see the details of the error on the Pending changes page. Users tap on a record displaying a conflict icon and they’re taken to the Conflict Resolution page to resolve the issue. After the conflict is resolved and a successful sync to Salesforce, the record disappears from the Pending Changes page.
- An error icon![Red Sash](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/s1_edit_offline_red.png) indicates that an error has occurred.
    
    - If the changes are made while online, the error icon appears immediately.
    - If the changes are made while offline, the error icon appears when network connectivity is restored.
    
    When users tap on a record with an error, they’re taken to the edit page of that record to fix the error.
    
    While rare in occurrence, sometimes an error is irreconcilable. For example, if an edit is made to a record while offline and someone else deleted that record from Salesforce, the error that appears on that change is irreconcilable. In this scenario, users can only dismiss the irreconcilable change from the Pending Changes page.

![Salesforce App Pending Sync](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/mobile_offline_updates_224.png)