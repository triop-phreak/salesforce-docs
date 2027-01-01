---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df0fe0fe06237232f448330ffde136d0c6d7925a84687cdcca0a4ff38eed028d
title: Configure Action Launcher in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_deployment_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_deployment_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b426786694f8fceb8c1afd370f59afe9f5f38dd000cd1dfcf267a06db2cc8a86
description: To help people launch actions through Action Launcher without logging in to Salesforce, add Action Launcher to your Experience Cloud site.
products:
  - Manufacturing
release: "264"
---
# Configure Action Launcher in Your Experience Cloud Site

To help people launch actions through Action Launcher without logging in to Salesforce, add Action Launcher to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1014e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1014e80 ">To configure Action Launcher in your Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1014e80 ">Industry Service Excellence permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Click **Builder** for the site in which you want to add Action Launcher.
3. Select the required record page from the Home menu.
4. Drag the **Action Launcher** component from the Components menu to the relevant content area.
5. To specify the actions that users can search for and initiate from the Action Launcher component, in the component properties pane, select **Action Launcher deployment** in the Action Launcher Configuration dropdown.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_tip.png)
    
    Tip You can reuse a deployment on multiple pages.
6. From the Action Launcher Deployment dropdown, select a deployment.
7. If needed, enter a custom title in the Action Launcher Title field.
8. Publish your changes.