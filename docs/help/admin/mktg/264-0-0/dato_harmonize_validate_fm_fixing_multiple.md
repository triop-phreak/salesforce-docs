---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05aa6f870d4d16295524c87d46cb562f48a08151ced4e3f637329cafce47b6cf
title: Fix Multiple Files Using Import and Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_validate_fm_fixing_multiple.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_validate_fm_fixing_multiple.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3fa967d11773353b6202ad6b0afd851ca32a1805ab741922cd24b6b471923e1
description: Use import and export to fix multiple files when exceptions occur. There are two types of export options; export and download a file, or use schedule export to export the report at a set time and send to specific recipients.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Fix Multiple Files Using Import and Export

Use import and export to fix multiple files when exceptions occur. There are two types of export options; export and download a file, or use schedule export to export the report at a set time and send to specific recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48371e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48371e38 ">To use Fix &amp; Maintain:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48371e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Harmonization Center**, and then **Fix & Maintain**.
2. Select the entities to export.
3. To create a downloadable report with each entity in a separate sheet, click **Export** from the top toolbar.
4. Edit the files using a local editor and then import the files back into **Fix & Maintain**. Or
5. Create a scheduled export with a defined schedule and recipients. Click **Create Scheduled Export** and then:
    1. Enter the report name.
    2. Enter a description for the report.
    3. Enter the recipients’ email addresses.
    4. Define the frequency. For example, daily at 9:00 AM.
    5. Click **Save**.