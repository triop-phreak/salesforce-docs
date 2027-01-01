---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e3139cfab5f393c2ed211767a0397c4a0f9d9417a246e5510fce4e3c641ead7
title: Export Backup Data from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_exportdata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_exportdata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec875faca083cfeba33746c47866a8c71727aa9082177a8ae68d254e29f5303f
description: Your Salesforce org can generate backup files of your data on a weekly or monthly basis depending on your edition. You can export all your org’s data into a set of comma-separated values (CSV) files.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Export Backup Data from Salesforce

Your Salesforce org can generate backup files of your data on a weekly or monthly basis depending on your edition. You can export all your org’s data into a set of comma-separated values (CSV) files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Weekly export available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
                <strong>Unlimited</strong> Editions
              </p>
              <p style="margin-bottom:0;">Monthly export available in: <strong>All</strong> editions,
                except for Database.com</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38465e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38465e75 ">To export data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38465e75 ">Weekly Data Export</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Users with the “Weekly Data Export” permission can view all exported data and all custom objects and fields in the Export Service page. This permission is granted by default only to the System Administrator profile because it enables wide visibility.

You can generate backup files manually once every 7 days (for weekly export) or 29 days (for monthly export). In Professional Edition and Developer Edition, you can generate backup files only every 29 days. You can schedule backup files to generate automatically at weekly or monthly intervals (only monthly intervals are available in Professional Edition and Developer Edition).

Heavy traffic can delay an export delivery. For example, assume that you schedule a weekly export to run until the end of the month, beginning April 1. The first export request enters the queue, but due to heavy traffic, the export isn’t delivered until April 8. On April 7, when your second export request is scheduled to be processed, the first request is still in the queue. So, the second request isn’t processed until April 14.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Only active users can run export jobs. If an inactive user schedules an export, error emails are generated and the export doesn’t run.

1. From Setup, enter Data Export in the Quick Find box, then select **Data Export** and **Export Now** or **Schedule Export**.
    
    - The **Export Now** option prepares your files for export immediately. This option is only available if enough time has passed since your last export.
    - The **Schedule Export** option allows you to schedule the export process for weekly or monthly intervals.
2. Select the desired encoding for your export file.
3. Select Include images, documents, and attachments and Include Salesforce Files and Salesforce CRM Content document versions to include these items in your export data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Including special content in the export increases data export processing time.
4. If you want to have spaces instead of carriage returns or line breaks in your export files, select Replace carriage returns with spaces. This selection is useful if you plan to use your export files for importing or other integrations.
5. If you're scheduling your export, select the frequency (only available for orgs with monthly exports), start and end dates, and time of day for your export.
6. Under Exported Data, select the types of data to include in your export. If you aren’t familiar with the terminology used for some of the types of data, we recommend that you select **Include all data**. Note the following:
    
    - Formula (derived) and roll-up summary fields are always excluded from exports.
    - If your org uses divisions, data from all divisions is included in the export.
    - If your org uses person accounts and you are exporting accounts, all account fields are included in the account data.
    - If your org uses person accounts and you are exporting contacts, person account records are included in the contact data. However, the contact data only includes the fields shared by contacts and person accounts.
    - The **Include all data** option selects all objects for export at the time the checkbox is selected. For a recurring scheduled export, be sure to reselect the **Include all data** option to include newly created objects.
7. Click **Start Export** or **Save**.
    
    Salesforce creates a zip archive of CSV files and emails the user who scheduled the export when it’s ready. The email address for this notification can’t be changed. Exports complete as soon as possible, however we can't guarantee the date and time of completion. To download the zip file, follow the link in the email or click **Data Export**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Users can download files one at a time, with a 60 second wait between each download. This rate limit prevents system overload to maintain fast, reliable downloads for everyone.
    
    Zip files are deleted 48 hours after the email is sent (not including weekends). For example, if the email is sent on a Friday, the .Zip file is deleted on Tuesday.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note For security purposes, Salesforce can require users to pass a CAPTCHA user verification test to export data from their org. This simple text-entry test prevents malicious programs from accessing your org’s data. To pass the test, users must correctly type the two words displayed in the overlay’s text box. The words entered in the text box must be separated by a space.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Ensure that any automated processes that process the export files rely on the column headings in the CSV files, rather than the position of the columns.

Backup Data Export Considerations  
| Consideration | Description |
| --- | --- |
| No Sandbox Support | The data export service isn't supported in sandboxes. You can request an export in your sandbox, but the export doesn't get processed and doesn't complete. The only way to remove the export request after it's been queued is to refresh your sandbox. |
| File Size Considerations | If the size of data in the org is large, multiple .zip archives are created. Each .zip archive file contains one or more .csv files and can be up to 512 MB (approximately). If the total size of exported data is greater than 512 MB, the export generates multiple .zip files. |
| Chatter Posts and Comments | For Chatter posts and comments, we export up to 1000 characters. |

Depending on the encoding selected, you might have to make adjustments to the export file before viewing it. Use the instructions that apply to the character encoding you selected.

- [View Unicode (UTF-8) Encoded Export Files](https://help.salesforce.com/s/articleView?id=xcloud.admin_exportdata.htm&release=264.0.0&type=5)
- [View Unicode (UTF-16, Big Endian) Encoded Export Files](https://help.salesforce.com/s/articleView?id=xcloud.admin_exportdata.htm&release=264.0.0&type=5)
- [View Unicode (Little Endian) Encoded Export Files](https://help.salesforce.com/s/articleView?id=xcloud.admin_exportdata.htm&release=264.0.0&type=5)

## View Unicode (UTF-8) Encoded Export Files

If you have Microsoft Excel 2003:

1. Open Microsoft Excel.
2. Click **File** | **New**.
3. Click **Data** | **Import External Data** | **Import Data**.
4. In the Microsoft Excel text import wizard, select the CSV file.
5. Select "Delimited" and choose the "Unicode (UTF-8)" option for File origin.
6. Click **Next**.
7. Select Comma in the Delimiters section and click **Finish**. You might be prompted to select a range of cells.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If commas aren't appropriate for your locale, use a tab or other delimiter. Specify your delimiter in Data Loader Settings (**Settings** | **Settings**).
8. Repeat these steps for each file.

## View Unicode (UTF-8) Encoded Export Files for Microsoft Excel (pre-2003)

If you have an earlier version of Microsoft Excel (pre-2003):

1. Open the file in Microsoft Excel.
2. Select **File** | **Save As**.
3. Save the file as type Web Page.
4. Select **Tools** | **Options** | **General** tab and click the **Web Options** button.
5. Select the Encoding tab, and then choose the "Unicode (UTF-8)" option.
6. To close the dialog boxes, click **OK**.
7. To save the file with selected encoding, select **File** | **Save**.
8. Repeat these steps for each file.

## View Unicode (UTF-16, Big Endian) Encoded Export Files

Open the export files in a text editor that supports this character set. Microsoft Excel does not support this character set.

## View Unicode (Little Endian) Encoded Export Files

1. Open the file in Microsoft Excel.
2. Click column A to highlight the entire first column.
3. Open the **Data** menu and choose **Text to Columns**.
4. Select the "Delimited" radio button and click **Next**.
5. Select "Comma" in the Delimiters section and click **Finish**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note If commas aren't appropriate for your locale, use a tab or other delimiter. Specify your delimiter in Data Loader Settings (**Settings** | **Settings**).
6. Repeat these steps for each file.