---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 995b9c750fcbb99fe67f83e4dd8f4ad283b4aae9736bb9d0e9882d4daf7ce0a8
title: Create Versions of CSV-Based Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_create_version_of_csv_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_create_version_of_csv_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b306546fe0641aa582a8dcbb4156037d8b344d0098b3998e852f456b697247ba
description: When you use CSV as the source data for your decision table, you can maintain multiple versions of the decision table. You can activate multiple versions, and assign ranks for managing conflicts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Versions of CSV-Based Decision Tables

When you use CSV as the source data for your decision table, you can maintain multiple versions of the decision table. You can activate multiple versions, and assign ranks for managing conflicts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34906e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34906e71 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34906e71 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34906e71 ">To run decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34906e71 ">
              <p>Rule Engine Designer </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Lookup Tables**.
2. Select the decision table that you created by using CSV as the source.
3. To create a version, from the Versions tab, click **New**.
    
    The Create a New Version dialog box appears.
4. Enter a **Version Name** for the new decision table version.
5. Enter a **Version Number**.
6. Enter a **Rank Number**.
    
    If multiple versions are active, the version with the higher rank is executed. Rank 1 is higher than rank 2, and so on.
7. Enter a **Start Date** and an **End Date**.
8. To copy rows from an existing decision table version:
    1. Select **Copy Rows from a Version**.
    2. In **Source Decision Table**, select a decision table version.
9. Click **Create**.

A version of the CSV-based decision table is created. All versions of the decision table are listed in the Versions tab. To activate a version, click the version and then click **Activate**.