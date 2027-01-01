---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90046b8777886a65cc9fb806781ead359d01444147f61437958317da5f3aa879
title: Edit Decision Matrix Rows and Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/edit_decision_matrix_rows_and_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.edit_decision_matrix_rows_and_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c2fa76cb24db3ca42a6cc029702dd2b874763a1c04ee26dd8cd22f8159c5efd
description: You can't edit an active decision matrix version. To edit an active decision matrix version, disable the version first. You can edit decision matrix columns if only one version of a decision matrix exists and the version has fewer than 1,000 rows.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Edit Decision Matrix Rows and Columns

You can't edit an active decision matrix version. To edit an active decision matrix version, disable the version first. You can edit decision matrix columns if only one version of a decision matrix exists and the version has fewer than 1,000 rows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35697e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35697e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35697e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35697e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35697e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_warning.png)

Warning Don't edit matrix column and row objects directly. Use the table on the Decision Matrix Version page.

1. Click the app navigation menu of Business Rules Engine, and then select **Decision Matrices**.
2. Click the decision matrix that you want to edit.
3. On the record page of the decision matrix, on the Related tab, click the version for which you want to modify data.
4. To edit or reorder the columns, on the Matrix tab of the version, click the actions menu, and then select **Edit Columns** or **Reorder Columns**.
    
    ![Down arrow for version actions menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_reorder_columns.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)
    
    Important Salesforce recommends not changing the Data Type of an existing column header. When you change the Data Type, the data in the column can be corrupted, requiring you to reenter all the data.
5. To modify row data, click a table cell, click ![Pencil icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_matrix_row.png) in the cell, and then enter the new value.