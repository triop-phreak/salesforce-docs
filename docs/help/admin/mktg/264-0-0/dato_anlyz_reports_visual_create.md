---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8dd729dcccf9e0ba867569f05a2ea9d6189ff43ad86c4b89913696f85377dcc
title: Create a Visual Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_reports_visual_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_reports_visual_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f32c549381daf56505973fcd839a8cbba508054f07b71793b4eccc769706c5c
description: A visual report is a screenshot of a dashboard page. You can export it as a PNG, PDF, or PPT file.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Visual Report

A visual report is a screenshot of a dashboard page. You can export it as a PNG, PDF, or PPT file.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d38172e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d38172e38 ">To create and manage reports </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38172e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. On the **Analyze & Act** tab, click **Reports** in the left panel.
2. Click the plus (**+**) icon.
3. Enter the general information:
    1. Name the report, and select the export format.
    2. For **Purge Report History**, enter the number of days after which the report is deleted. For example, if you enter 30, the report’s history is deleted after 30 days.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note The default maximum number of days you can use the history is 180 days.
    3. Optionally, select **Include the Description in the report**.
4. Define configuration details:
    1. Select the collections you want to include in the report. All dashboards and widgets that belong to the selected collection become available for selection.
    2. Select the dashboards you want to include in the report.
    3. Select the widgets you want to display in the report. (Available for PNG only) The default is all widgets in page.
    4. (Optional) Click **Add Filters** to apply a filter to the report.
5. (Optional) Add Advanced Report settings:
    1. Assign the report a different name from the one you entered in the General section. For example, you could create a general name for a report familiar to an admin role, but give the extracted report a different name for the recipient of this report. You can also add tags in the report file name field. For example, {DATA\_START\_DATE} and {DATA\_END\_DATE} automatically enter the report’s start and end dates to the report name.
    2. To include headers in the report, select **Headers**.
    3. To create a unique encryption key to encrypt and decrypt your files, select **GPG Encryption**.
6. Define scheduling and delivery methods for the report.