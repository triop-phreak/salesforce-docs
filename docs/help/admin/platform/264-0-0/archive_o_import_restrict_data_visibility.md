---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70f2ebcaea6556df484533a815726216ec850da86362f0704b94971f99d3bae3
title: Restrict Visibility for Imported Data in the Archive Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_import_restrict_data_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_import_restrict_data_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e45cab1dff17f2660d8f9ee37df07a35cec32879294b7c9549b5cf0596055d39
description: Secure sensitive archived records by manually enabling Archive Widget Search Restriction Rules and uploading custom sharing entries for specific objects. This configuration prevents unauthorized users from accessing imported data in the Archive widget while maintaining visibility for record owners.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restrict Visibility for Imported Data in the Archive Managed Package

Secure sensitive archived records by manually enabling Archive Widget Search Restriction Rules and uploading custom sharing entries for specific objects. This configuration prevents unauthorized users from accessing imported data in the Archive widget while maintaining visibility for record owners.

Transitioning the widget from its default open-access state to a restricted model based on your defined Salesforce IDs and access levels ensures data privacy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note To maintain visibility for the original record owner, include the owner's Salesforce ID in your share import file.

Important Considerations

- Salesforce admins with the Archive Override Widget Restriction Rule permission set can always see all records, regardless of the share table status.
- When creating your CSV, the `RowCause` field requires a value of `Manual` or `Owner`.

Before you import your data, complete these tasks.

- Set the Salesforce Organization-Wide Default for the object to `Private`.
- Turn off Exclude Share Objects in Archive Settings.
- Configure the Restriction Rule in Archive Settings.

## Phase 1: Turn on Restriction Rules

Configure the Archive widget to recognize sharing requirements for your specific object.

1. Go to Widget Search Restriction Rules under Search in Archive Settings.
2. Click **Add Object**.
3. Select the Share Object associated with your data, such as CaseShare.
4. Click **Submit All**.
5. Click **Confirm**.
    
    The status changes to Active.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note This process can take up to 30 minutes. You can continue working while the rule activates.

## Phase 2: Import Records and Sharing Logic

Import your primary records and their corresponding sharing entries together to restrict visibility upon upload.

1. Define and save your record IDs.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)
    
    Important Unlike standard Salesforce inserts, Archive doesn't generate these IDs for you. Define the record IDs in your import file and retain a mapping of them to link.
2. Create import files for both the primary object, such as Cases, and the Share Object, such as CaseShare.
3. Make sure that the Share Object data includes these mandatory fields.
    
    - Parent ID: The unique ID that you defined for the archived record.
    - User or Group ID: The Salesforce ID of the user, role, or public group receiving access.
    - Access Level: The permission level, typically Read.
4. Upload the Share CSV file by using the import tool.

## Phase 3: Verify Record Security

Test imported data visibility to make sure that the fail-open state resolves.

1. Log in as a standard user not listed in the Share file. Verify that the records don't appear in the Archive widget.
2. Log in as the record owner. Verify that a record owner can see the records.