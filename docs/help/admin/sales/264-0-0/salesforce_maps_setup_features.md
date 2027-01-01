---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42abe2b315999b7a4e17188e4b488eb22fd4ee9ba2ba46d0d2a782ad88589323
title: Configure Salesforce Maps Global and Permission Group Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 333c748c3057ea07f8c2dcc49f12808b97864302bad4e777e61c3666f76c528f
description: Global preferences apply org-wide, and permission group settings apply only to the users in each permission group. Configure both before rolling out Maps to your users.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Configure Salesforce Maps Global and Permission Group Settings

Global preferences apply org-wide, and permission group settings apply only to the users in each permission group. Configure both before rolling out Maps to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14017e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14017e78 ">To configure permission groups:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14017e78 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Configure Permission Group Settings

Permission group settings apply to the users assigned to each group. Configure them per group so users get the behavior that fits how they work.

1. From **Setup > Installed Packages**, find Salesforce Maps and click **Configure**.
2. Open **Permission Groups** and select the group.
3. Click **Edit**.
4. To improve the plotting time of marker layers on mobile, select **Visible Area Enabled on Mobile by Default**. When selected, Maps restricts results to the current map view, so only previously geocoded records plot. To let users see all records, leave it cleared.
5. Save.

## Configure Global Preferences

Global preferences apply org-wide.

1. From **Setup > Installed Packages**, find Salesforce Maps and click **Configure**.
2. Open the global preferences settings.
3. To make route visibility follow your role hierarchy, select **Routing Role Security**. If you leave it cleared, any user can view and create routes for other users.
4. Save.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_warning.png)

Warning Don't select **Debug Logs**. It's reserved for Customer Support to capture data when you have an open case.

- **[Set the Default Basemap in Salesforce Maps](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_basemap.htm&release=264.0.0&type=5)**  
    Control which map style users see by default when they open Maps.