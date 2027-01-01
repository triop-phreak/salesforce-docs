---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14015b94dc57d16bdcf0962793105a23411da91815017bc91e29ef5297e4d9df
title: Create and Configure a Grouped Decision Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_the_matrix_version_for_the_first_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_the_matrix_version_for_the_first_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 739da1cc7cabdaae018328d0a61fcf682708fa46478454450d5e27e9492d1782
description: When you create a grouped decision matrix, the first grouped version is created by default. This version has the same name as the matrix, but is suffixed with V1. Edit the name to give the version a descriptive name, and add a group key or a sub group key value. When you configure the first version of a grouped decision matrix, you also specify the column headers for all versions. You can’t create other group versions before creating the column headers in the first version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Configure a Grouped Decision Matrix

When you create a grouped decision matrix, the first grouped version is created by default. This version has the same name as the matrix, but is suffixed with V1. Edit the name to give the version a descriptive name, and add a group key or a sub group key value. When you configure the first version of a grouped decision matrix, you also specify the column headers for all versions. You can’t create other group versions before creating the column headers in the first version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7865e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7865e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7865e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7865e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7865e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Matrix** | **Next**.
5. Enter a name for the decision matrix.
6. For Type, select **Grouped**.
7. Enter a group key, and then, if necessary, a sub group key.
    
    For example, to group by geographic region, you can set the group key to Country and the sub group key to State.
8. Save the matrix.
    
    The first grouped version of the matrix is created by default.
9. On the record page of the decision matrix, on the Related tab, select the first version.
10. In the version header, click **Edit**.
11. To enter a description for the group, edit the version name.
    
    For example, if the matrix is named Shipping Fees and the group key is State, you can name the version Shipping Fees CA.
12. Add a start date time, and then, if necessary, an end date time for the version.
    
    The default start date time is today.
13. Enter a rank number.
14. Enter a group key value.
    
    If you specified a sub group key at the time of creating the matrix, enter a sub group key value. For example, if you set the group key to State while creating the grouped matrix, your group key value can be California.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_tip.png)
    
    Tip You can’t add columns and rows before specifying the key values.
    
    When you invoke a grouped matrix that has multiple simultaneously active versions, the group and sub group key values that you enter determine which version is considered.
15. Save your changes.
16. Enter data for the group:
    
    1. On the Matrix tab, click **Add Column**, and then specify the column header name, header type, and data type.
        
        Don't include spaces in the column header.
    2. To add more columns, in the Add Column window, click **Add Column**, specify the details for additional columns, and then click **Done**.
    3. To add rows, click **Add Row**.
    4. To add row data, click a table cell, click ![Pencil icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_matrix_row.png) in the cell, and then enter the value.
    
    To enter data by uploading a CSV file, click **Upload CSV File**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
    
    Note If after uploading the CSV files you don't see the rows, refresh the browser.
17. Save the matrix version.
18. To activate the version, from the matrix version header, click **Activate**.
    
    Expression sets and other processes can call only matrices that have at least one active version.