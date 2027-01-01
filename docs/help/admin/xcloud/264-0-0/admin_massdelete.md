---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d90fa97779914adbe0c46a9967094a8fd584feaa96f0a12da3a108d87a4b43
title: Delete Multiple Records and Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_massdelete.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_massdelete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 516b06ee5c5efd7d2c933a88d8b925af03346aa1f7645fa4dd64085839eda973
description: You can delete multiple reports or records at the same time.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Delete Multiple Records and Reports

You can delete multiple reports or records at the same time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159018e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159018e38 ">To mass delete data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159018e38 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

The record types you can mass-delete include cases, solutions, accounts, contacts, leads, products, and activities.

Here are some ways that mass delete is handy.

- You’ve identified multiple reports that are no longer used and you want to unclutter the list of reports on the Reports tab.
- You imported your leads incorrectly and you want to start over.
- A user who recently left your company had contacts that were duplicates of other users’ data and you want to delete these duplicate contacts.
- You used to enter leads as accounts with the Type field set to Prospect. You now want to convert these accounts into leads.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip Run a report of these accounts, export it to Excel, and then use the Import Leads wizard to import the data as leads. Then using mass delete, select accounts as the record type to delete and enter Type equals Prospect to locate all accounts you want to delete.
- You want to delete all the leads that have been converted for your org. Select the lead record type, enter Converted equals 1 for the search criteria, and then click **Search**.
- You want to clean up web-generated leads that were created incorrectly or delete accounts and contacts with whom you no longer do business.

1. We strongly suggest you run a report to archive your information and export your data weekly.
2. From Setup, enter Mass Delete Records in the Quick Find box, then select **Mass Delete Records** and click the link for the type of record to delete.
3. Review the information that is deleted with the records.
4. Specify conditions that the selected items must match, for example, “State equals California.”
5. If you’re deleting accounts, specify whether you want to delete accounts with attached closed/won opportunities or attached opportunities owned by others.
6. If you’re deleting products, select **Archive Products** if you also want to delete products that are on opportunities.
    
    This option deletes products that are not on opportunities and moves them to the Recycle Bin. It also archives products that are on opportunities. These products are not moved to the Recycle Bin and cannot be recovered.
    
    To delete only those products that are not on opportunities, don't select **Archive Products**. Selected products that are on opportunities remain checked after the deletion to indicate that they were not included in the deletion.
7. To find records that match, click **Search** and select the items you want to delete. To select all currently displayed items, check the box in the column header.
8. To permanently delete records, select **Permanently delete the selected records**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important Selecting this option prevents you from recovering the selected records from the Recycle Bin.
9. Click **Delete**.
    
    If you did not select **Permanently delete the selected records**, deleted items are moved to the Recycle Bin.

#### See Also

- [Notes on Using Mass Delete](https://help.salesforce.com/s/articleView?id=xcloud.admin_massdelete_notes.htm&release=264.0.0&type=5 "Consider the following when using mass delete:")
- [Undoing an Import](https://help.salesforce.com/s/articleView?id=xcloud.import_undo.htm&release=264.0.0&type=5 "If you import accounts, contacts, leads, or solutions by mistake, your administrator can delete the items you mistakenly imported.")