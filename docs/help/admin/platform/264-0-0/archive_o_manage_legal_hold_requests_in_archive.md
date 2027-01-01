---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 051935f6f65cc526f56ece5217d75547d6844e52975647f3ebaa5678d7bba584
title: Manage Legal Hold Requests in Archive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_manage_legal_hold_requests_in_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_manage_legal_hold_requests_in_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64cf6fcdaa1ffb221b8bbf885e4b85fbf8022b8c05a96d9a3a8aa6bbd3a5f800
description: Place archived records on legal hold by creating a legal hold request in the Archive managed package. Records can be placed on hold multiple times. For example, if a company is facing litigation, any archived records mentioning the involved individual can be placed on legal hold.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Legal Hold Requests in Archive

Place archived records on legal hold by creating a legal hold request in the Archive managed package. Records can be placed on hold multiple times. For example, if a company is facing litigation, any archived records mentioning the involved individual can be placed on legal hold.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

Once records are under legal hold, they can't be unarchived, deleted, or removed—whether accessed through the RTBF SDK or the user interface.

1. Go to the Archive Search tab.
    
    The Archive Search page is displayed.
2. Search the Archive base for any ID, text string: word, term, name, etc, for the individual whose records you wish to put on hold, or select the desired Object and Field from the dropdown list.
3. If necessary, click Add Date Range to select a date range to narrow your record search.
4. Press Enter or click the search icon.
    
    The results are displayed.
    
    Click the down arrow to view, export, or unarchive the record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Records under legal hold are marked with a lock icon. Hovering over the lock reveals the number of hold requests associated with the record.
5. At the top-right of Archive Search, click the Settings icon to open the dropdown menu, and select Perform Legal Hold.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note If the option to select Perform Legal Hold is unavailable, please get in touch with your System Administrator to grant you the necessary permissions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The total number of held records may be higher, as Own also archives related child records.
    
    The Hold Records in Archive window displays the number of root records that are held.
6. Enter an Operation Name.
7. Enter a Description for the record.
8. Click **Hold**.
    
    A success message appears.

Legal Hold Report

You can view a list of the legal hold requests performed in the Legal Hold Report.

Find the report using one of these options.

- On the Archive Home Page, click **Legal Holds Requests**.
- At the top-left of the page, click the menu icon, and filter by typing "Legal Hold Report". Then select **Legal Hold Report**.
    
    The Legal Hold Report features this information.
    
    - Legal Hold Date
    - Name
    - Email
    - Number of Records
    - Description
    - Status

## Unhold a Request

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note If the option to Unhold a legally held record is not available, please get in touch with your System Administrator to grant you the necessary permissions.

1. On the Archive Home Page, click Legal Hold Requests Legal Hold Report.
2. Click the arrow next to the record you wish to unhold, and select Unhold. The Unhold Confirmation window is displayed.
3. Click **Confirm**.
    
    A success message appears.

Legal Hold Dropdown

You can click the down arrow to view, unarchive and export a record.

- **View:** You can view additional information about the record. If the record is an archived record, and it is legally held, an additional Related Legal Hold Requests tab is displayed showing the list of jobs that are holding the record.
- **Unarchive**: If any of the records are legally held, this option is unavailable.
- **Export**: Exports the specific record.