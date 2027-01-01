---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c15a993a27ee7f4710cbf1997fb637b7f0a30ee3a30949d3e0c237bd47b1bb5
title: Create a Decision Matrix Version from an Existing Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_new_matrix_version_from_selected_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_new_matrix_version_from_selected_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 813b9d6c20230fae484a7e24afdb6513e0a0bc25e8fa730c46fdd3bf67ea4a1f
description: To copy all the data from a selected decision matrix version to a new version easily and quickly, create the version from an existing matrix version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Matrix Version from an Existing Version

To copy all the data from a selected decision matrix version to a new version easily and quickly, create the version from an existing matrix version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25382e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25382e69 ">To create, update, and delete decision matrices</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25382e69 ">Rules Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25382e69 ">To run decision matrices</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25382e69 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. Click ![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png), and then find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Select a decision matrix.
4. On the Related tab of the record page for the decision matrix, select the version from which you want to create a new version.
5. In the details section of the selected version, click **New Version**.
6. Select an option:
    
    - If you don’t want to include rows from the selected version in the new version, select **Include column headers**.
    - To include both column headers and rows in the new version, select **Include column headers and rows.**
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)
        
        Note You can copy up to 50,000 rows simultaneously. The time taken to create a version depends on the number of rows that you copy.
7. Enter a name for the new version.
8. Add a start date time and, if necessary, an end date time for the version.
9. Enter a rank number.
    
    Ensure that the rank is unique within the decision matrix.
10. Enter a version number.
11. Click **Done**.
12. To activate your decision matrix version, from the actions menu for the new decision matrix version, select **Edit** | **Enabled**.
    
    Expression sets can call only active matrix versions.
13. Save your work.