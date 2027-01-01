---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b01e529aa753e47f3b7dc5415e287bdc3cbb2bf778797a69b13fa730d0bbc3e
title: Sort and Filter Decision Matrix Rows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sort_and_filter_decision_matrix_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sort_and_filter_decision_matrix_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef1d1703746a979608f8e62df6e63e9e4a9c3a2097018d4c2cb752948ca81d8b
description: You can sort decision matrix rows in ascending or descending order of the values in a column. You can also filter rows based on column values.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Sort and Filter Decision Matrix Rows

You can sort decision matrix rows in ascending or descending order of the values in a column. You can also filter rows based on column values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21222e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21222e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21222e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21222e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21222e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Decision Matrices**.
3. Click the link for the decision matrix that you want to open, and then click the link for the version of the decision matrix.
4. To sort rows in the decision matrix version:
    1. Click a column header.
        
        Clicking repeatedly toggles between ascending and descending sort orders. You can sort numerically or alphabetically.
        
        ![Column headers in a decision matrix.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/sort_dm.png)
5. To create and apply row filters:
    1. On the Matrix tab of the version, click ![Funnel icon, which opens the Add Filter popup menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/filtersicon.png)​​.
    2. In the Filters window, click ​**Add Filter**​​.
    3. From the ​Field​​ dropdown list, select a column name.
    4. Select an ​operator​​​​.
    5. In the ​Value​ field, enter the value on which to filter.
        
        For a boolean field, select ​**True**​ or ​**False**​​.
    6. Click ​**Done**​​.
    7. To filter the rows, click ​**Apply**​​.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note For a large matrix, this process can take a few minutes. Including row edits in filters can also take time.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note Filters persist until you remove them.
6. To remove a filter:
    1. Click ![Funnel icon, which opens the Add Filter popup menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/filtersicon.png)​​.
    2. In the Filters popup, click **X** for each filter that you want to remove.
    3. When you finish removing filters, click ​**Apply**​​.