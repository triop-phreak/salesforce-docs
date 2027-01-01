---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d45ba787be738b448acdbddb2b0d2723748b84dd8af273508811204d8bfb7ea
title: Update Data Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_manage_changes_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_manage_changes_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61dbaf930e291496e479c51756f2a2383bf9656c2c15bb4e4c1e5108ba9529ae
description: You can edit raw measurement data for specific data in a data stream. Dimension data can’t be edited and remains as is. Also, dimension values appear as they do in the raw data. If you made changes in the Dimension Explorer, you don’t see those changes here.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Update Data Manually

You can edit raw measurement data for specific data in a data stream. Dimension data can’t be edited and remains as is. Also, dimension values appear as they do in the raw data. If you made changes in the Dimension Explorer, you don’t see those changes here.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68644e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68644e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68644e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. From the toolbar, click **More**, and then select **Manual Data Update**.
5. Select the date that you want to edit data for.
6. Go to the row where measurement data exists and enter a new value.
7. Click **Done**.

When editing measurement data manually, the platform deletes the updated row from the original data stream and creates a new data stream. This data stream doesn’t appear in the Data Streams List, but it’s linked to the original data stream. You can view the manual updates in the data stream’s log under **Manual Update Logs**.