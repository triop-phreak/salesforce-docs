---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6165394bf6a24004a8fec1009d695d1687b89b68415a0816ec1334005d5a9a98
title: View Archived Records in the Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_view_archived_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_view_archived_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b34eab9f6727b5c85c06f85d18cd27f2b41973eac9b7fb1ca8136a7287f6d923
description: When a record is archived, the Archive app preserves the record's metadata at the time of archiving, including its assigned Record Type and the data available on the layout. Page Layouts are based on the viewing user's profile, while Dynamic Forms aren't supported for archived records.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Archived Records in the Archive App

When a record is archived, the Archive app preserves the record's metadata at the time of archiving, including its assigned Record Type and the data available on the layout. Page Layouts are based on the viewing user's profile, while Dynamic Forms aren't supported for archived records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Archive Search respects only object-level permissions. Users with Archive Search access can view all records for accessible objects. For standard users who need sharing rules applied, use the Archive component instead.

## Record Types, Page Layouts & Dynamic Forms

Characteristics of Record Types:

- Record Types are preserved during archiving.
- The Record Type assigned to a record at the time of archiving determines which fields and picklist values are available when the record is viewed in Archive.
- Record Types continue to function as expected in Archive, so users can distinguish between different record configurations.
    
    For example, two Case records are archived: one with the Customer Support Record Type, and one with Technical Issue. When users view the archived records, they see fields specific to each Record Type.

Characteristics of Page Layouts:

- Page Layouts are supported for archived records.
- Archive respects profile-based Page Layout assignments. The Page Layout that a user sees when viewing an archived record is determined by their Salesforce profile.
- Page Layout behavior in Archive is consistent with how layouts are assigned and shown in Salesforce.
    
    For example, two users with different profiles view the same archived Asset record. Each user sees the record with a different field arrangement based on their assigned Page Layout.

Characteristics of Dynamic Forms:

- Dynamic Forms give records the ability to show fields and components conditionally, based on user input or field values.
- Dynamic Forms and Dynamic Actions aren't rendered when viewing archived records. Archived records appear in the standard Page Layout associated with the user's profile.
- To interact with or view a record in its Dynamic Form layout, unarchive the record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Although Dynamic Forms and standard Page Layouts are both assigned via the Lightning App Builder, only Page Layouts are supported for viewing archived records.

## Access Archived Records

Users can access archived records through Archive Search and Archive component.

Characteristics of Archive Search:

- Users can locate and view archived records across the org with Archive Search.
- Users require the Archive Search permission set assigned to access this feature.
- Users can search by record ID, owner ID, and other searchable fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Some objects, such as Feed, History, Relation, and Share, aren't searchable.
- Due to sync processes, archived data becomes searchable within two hours after archiving.
- Archive Search provides access to all archived data.
- Archive Search doesn't respect Sharing Rules. All users with access to Archive Search can view all archived records, regardless of sharing settings.

Characteristics of Archive component:

- Users can view archived records directly within Salesforce record pages with the Archive component.
- Archive component types include:
    - Archive Single Objects: Shows a single related archived record.
    - Archive Multiple Objects: Shows a list of related archived records.
- Archive component can be added to Lightning Record pages or Visualforce pages, depending on the interface in use.
- To access Archive component, assign users the Archive View Archived Records permission set. Also, configure Sharing Settings to Public Read Only for the relevant objects.
- To control end-user visibility of specific archived records based on Salesforce Sharing Rules, apply Archive Component Restriction Rules. Users only see records that they have access to, which aligns with your org's data security policies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Unlike Archive Search, Archive component respects Salesforce Sharing Rules, providing more controlled access to archived records.

## Important Considerations

- Archive reflects the record's configuration at the time of archiving, including Record Type and related field values.
- Page Layouts seen in Archive are consistent with what the user sees in their org, excluding any layout configured via Dynamic Forms.
- For the most accurate representation of a record that uses Dynamic Forms, perform an unarchive operation.
- When configuring access to archived records, consider the differences between Archive Search and Archive component regarding data visibility and sharing rule enforcement.

#### See Also

- [Set Up the Archive Component in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_set_up_archive_widget.htm&release=264.0.0&type=5 "Show archived data as related lists within Salesforce. Even though the data has been archived and is no longer stored directly in Salesforce, end users can still access and view the data in the familiar Salesforce interface.")
- [Archive Component Restriction Rules](https://help.salesforce.com/s/articleView?id=xcloud.archive_widget_restriction_rules.htm&release=264.0.0&type=5 "Control end-user visibility in Salesforce of specific archived records according to object sharing tables in the Archive app. Applicable to Archive Single Objects and Archive Multiple Objects components.")
- [Archive Search](https://help.salesforce.com/s/articleView?id=xcloud.archive_search.htm&release=264.0.0&type=5 "Search for and view the records you've archived. Archive Search respects only object-level permissions, not sharing rules or role hierarchy, so users with access can view all records for accessible objects. Limit access to admins.")