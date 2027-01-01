---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f20c8e0e2f7af511e2e2e58dc67e90c58cb8faecd4fc12235b34b889cd89e806
title: Configure Permissions for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_cdp_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 676c2ed1fcbc3ca155de756e74a0d681f01814c6ebddbdde449accedcc3d439e
description: Configure the Data Cloud Salesforce Connector Integration permission set so that Data 360 can access your Health Cloud data.
products:
  - Health
release: "264"
---
# Configure Permissions for Data 360

Configure the Data Cloud Salesforce Connector Integration permission set so that Data 360 can access your Health Cloud data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52794e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52794e60 ">To manage permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52794e60 ">Manage Profiles and Permission Sets </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52794e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. Find and select **Data Cloud Salesforce Connector**.
3. Click **System Permissions**.
4. Click **Edit**.
5. Find and select **Manage Health Cloud**, **Manage Health Cloud Financial Data**, **Manage Health Cloud Utilization Management**, and **Perform medication reconciliation with Medication Management**.
6. Save your changes.
7. Click **Permission Set Overview**.
8. Click **Object Settings**.
9. Find a Health Cloud object that you want to use for score calculation in Data 360 and select it.
10. Click **Edit**.
11. In Object Permissions, select **Read** and **View All Records**.
12. In Field Permissions, select **Read Access** for the fields you have to use for your calculation.
13. Save your changes.
14. Update object and field permissions for every Health Cloud object you plan to use for your score calculations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You don’t have to assign this permission set to any users.

Now that the required permissions are configured, you can set up your data streams.