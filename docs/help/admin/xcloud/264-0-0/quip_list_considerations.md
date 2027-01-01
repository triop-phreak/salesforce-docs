---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e386ac9f86d86172d0972d88f3a336f8a47c8ab650623de1ba386177e426e1d9
title: Considerations for List Views in Quip
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_list_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_list_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23695ecc9b961f1e2229206716941b8b3a914289aba091b976b0c6c4f41497c7
description: As you add the Salesforce List live app to your documents, keep in mind these considerations.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Considerations for List Views in Quip

As you add the Salesforce List live app to your documents, keep in mind these considerations.

## New Records

You can’t create a record from a list view in Quip.

## Limits

The Salesforce List live app version 1.4.0 and later include these limits.

- Record Lists can include a maximum of 1,999 records.
- Related Lists can include a maximum of 500 records.

If you exceed a limit, a warning message appears.

You can see the version of the live app in the Salesforce List menu. Version 1.4.0 was released in April 2022. Prior versions of the Salesforce List live app support a maximum of 4,000 records.

## Template Related Lists

- Some related list types aren’t available in List Mode and must be added via Manual Mode. Reasons include:
    - The object isn’t set up as a related list in the selected record’s layout.
    - The authenticated user doesn’t have access to this data.
    - The UI API isn’t returning the data, possibly because it doesn’t support the related list type.

## Filters

- You can filter a field by a string, picklist, or numbered range value.
- String value filters use “includes” filter logic.
- Picklist value filters use “exact match” filter logic.
- String value filters are case insensitive.
- You can add filters only to a list view with loaded Salesforce data. Filters in Quip aren’t dynamic and can’t be added to a templated list view.
- You can apply filters only to visible fields.
- Removing a field from a list view removes the field’s filter.
- Filters added in Quip aren’t saved in Salesforce.
- Filters applied to a list view are visible to all users with access to the document. Filters aren’t specific to the viewing user.
- If Mirrored Salesforce Permissions are enabled, users without access to a field can’t see or edit filters added to it.
- You can’t add or update filters on mobile.

## Locked Fields

You can’t change locked fields in Quip.

## Refresh and Sync Functionality

- The owner of a list view added manually to a document is the user who added it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)
    
    Note Owner refers to the user whom the list view is based on.
- The owner of a list view added by copying a template is the user who copied it.
- The owner of a list view added using Process or Flow Builder is the first user to open the document.
- When the Salesforce List live app refreshes, it uses the data that the list view owner has access to. To check who owns a list view, click **Salesforce List** in the top left-hand corner, and see which org and user the list view is connected to.
- Any user can edit and comment on the list view fields in Quip. Only users with access to the fields in Salesforce can sync edits to Salesforce.
- A list view owner can choose to discard or save changes made by non-owners.