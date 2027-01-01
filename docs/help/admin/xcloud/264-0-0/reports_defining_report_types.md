---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2fd18892824f7b59fa25b49104ac0246e6037253cf37ad37449ae176be9958f
title: Create a Custom Report Type in the Legacy Custom Report Type Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reports_defining_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2803d5160d2cff63cdcc85a66401e1fcd9cfa3ad3542d647673bd829430149
description: Build a custom report type on any object, even objects that you don’t have permission to view. A custom report type provides more flexibility with object relationships and can include fields from objects with lookup relationships to expand the data available for report users.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Custom Report Type in the Legacy Custom Report Type Builder

Build a custom report type on any object, even objects that you don’t have permission to view. A custom report type provides more flexibility with object relationships and can include fields from objects with lookup relationships to expand the data available for report users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76380e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76380e79 ">To create and update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76380e79 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

These steps apply to the legacy custom report type experience. If the Report Types page in Setup resembles the one shown here and the **Enhanced Custom Report Type Setup Page** preference in Reports and Dashboards Settings isn’t selected, continue with these steps. Otherwise, use [Create a Custom Report Type in the Enhanced Custom Report Type Builder](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&release=264.0.0&type=5 "A custom report type provides more flexibility with object relationships. It can include fields from objects with lookup relationships to expand the data available for report users. You can build a custom report type in the Enhanced Custom Report Type Builder on any object, even objects that you don’t have permission to view.")

![Landing page of legacy custom report type builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/legacy_builder_custom_report_type.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Create a report type on Accounts, Contacts, and Opportunities.” For more information, see [Reports and Dashboards in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_reports.htm&language=en_US).

1. In Setup, in the Quick Find box, enter Report Types, and select **Report Types**.
2. On the Custom Report Types welcome page, click **Continue**.
3. Click **New Custom Report Type**.
4. Enter the report type details.
    
    1. Select the primary object for your custom report type.
        
        After you save the report type, you can’t change the primary object.
    2. Enter a unique report type label, a report type name, and a description to inform users which data is available in the report.
    3. Select the category for the custom report type to help users find it.
    4. Select an availability status.
    
    - During design and testing, select **In Development**. The report type and its reports are hidden from all users except those with the Manage Custom Report Types permission. Only users with that permission can create and run reports when a report type is in development.
    - If you’re ready to let all users access the report type, select **Deployed**.
5. Click **Next**.
6. (Optional) If you want to include fields from more than just the primary object, add related objects. You can also specify which records from the child objects are included in the report results.
    1. Click **Click to relate another object**.
    2. Select the criteria for the relationship.
        
        - If you select **Each "A" record must have at least one related "B" record**, only parent records with child records are included in the report. If you’re using Essentials Edition, you can only choose this option.
        - If you select **"A" records may or may not have related "B" records**, parent records are shown whether or not they have child records. All subsequent relationships use the may-or-may-not association.
    3. Add more objects as needed, and then click **Save**.
7. (Optional) Control which fields are available in a report.
    
    All custom reports based on that object include the fields that you specify.
    
    1. Click **Edit Layout**.
    2. From the View dropdown, select an object.
    
    - To add fields from the selected object, drag the available fields to the required section.
    - To add fields from objects that aren’t included in the report type’s structure, click **Add fields related via lookup**.
    
    After creating the custom report type, deploy it to make it available to other users.