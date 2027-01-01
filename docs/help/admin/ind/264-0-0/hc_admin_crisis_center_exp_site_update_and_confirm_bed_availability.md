---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5e2ff450d2c97fc47bede117365d736e7427e4a1a3e591df6272bc320a37ab4
title: Set Up an Experience Site for Facility Admins to Update Bed Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_exp_site_update_and_confirm_bed_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_exp_site_update_and_confirm_bed_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fda16b6a84f0d868fd5b4e9d1d6583e5b07fb989cc0a393bcf1034da082fbd5
description: Emails sent to care facility admins contain links that redirect them to your Experience site, where they can update the available bed count in their facilities.
products:
  - Health
release: "264"
---
# Set Up an Experience Site for Facility Admins to Update Bed Availability

Emails sent to care facility admins contain links that redirect them to your Experience site, where they can update the available bed count in their facilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121467e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121467e66 ">To use Crisis Support Center Management objects in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121467e66 ">Crisis Support Center Management for Experience Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121467e66 ">To use Digital Experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121467e66 ">OmniStudio User permission set</td>

          </tr>
        </tbody>
      </table>

Enable Digital Experiences to build Experience Cloud sites.

1. Build your Experience site.
    1. From Setup, under Digital Experiences, click **All Sites**.
    2. Click **New**.
    3. Select a template or build your own site.
    4. Enter a name and URL for your site and click **Create**.
2. Show care facility bed records in your site using navigation menus.
    1. On the Workspaces page, click **Builder**.
    2. In the Builder toolbar, click the dropdown next to the page name. Select the page where you want to add the navigation menus or create a page.
    3. Click **Settings**, then **Navigation**.
    4. Click the Default Navigation dropdown, and then click **Edit**.
    5. Click **Add Menu Item**.
    6. Enter a name for your menu item, and from the Type dropdown, select **Salesforce Object**.
    7. Select **Care Facility Bed** as the Object Type.
    8. Select your Default List View and click **Save Menu**.
3. To make your customizations available to site members, in the Builder toolbar, click **Publish**.
4. Add profiles that can access your site.
    1. On the Workspaces page, click **Administration**, then **Members**.
    2. Add the appropriate profiles to Selected Profiles.
    3. Add Crisis Support Center Management for Experience Cloud to Selected Permission Sets.
    4. Click **Save**.
5. On the Administration panel, click **Settings** and **Activate** your site.

#### See Also

- [_Salesforce Help_: Experience Cloud Setup Checklist](https://help.salesforce.com/s/articleView?id=ind.admin_community_tips.htm&type=5&language=en_US)