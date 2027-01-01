---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c2d6a163bada9ab0c560e09190a803085cc0e6083fbfcb51a27b7eef881f33
title: Configure Actionable Relationship Center for Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_actionable_relationship_center_for_community_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_center_for_community_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3a9e3ce027d84dc5e54d90905f82e8372fa6103a00d951e850838281bf80880
description: Actionable Relationship Center (ARC) in Experience Cloud sites help community users visualise relationships between patients, members, providers, and care team members. To make Actionable Relationship Center available in your site, create a permission set with the Health Cloud for Experience Cloud Sites license and assign it to the community users. Then, configure the ARC component on your Experience Cloud site.
products:
  - Health
release: "264"
---
# Configure Actionable Relationship Center for Experience Cloud Sites

Actionable Relationship Center (ARC) in Experience Cloud sites help community users visualise relationships between patients, members, providers, and care team members. To make Actionable Relationship Center available in your site, create a permission set with the Health Cloud for Experience Cloud Sites license and assign it to the community users. Then, configure the ARC component on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63923e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63923e68 ">To use Digital Experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63923e68 ">OmniStudio user permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63923e68 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63923e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Enable Digital Experiences in Setup and [build your Experience Cloud site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).

1. [Create an Experience Cloud site user.](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&language=en_US&type=5)
2. Create a permission set with the Health Cloud for Experience Cloud Sites permission set license.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label, API name, and description for your permission set.
    4. For License, select Health Cloud for Experience Cloud Sites.
    5. Save your work.
    6. On the permission set overview page, under System, click **System Permissions**.
    7. Click **Edit**.
    8. Enable the **Access Actionable Relationship Center for partner users** permission.
    9. Save your work.
3. Assign the permission set to the Experience Cloud site user.
    1. On the overview page of the permission set you created, click **Manage Assignments**, and then click **Add Assignments**.
    2. Select the Experience Cloud site users, then click **Assign**.
    3. Click **Done**.
4. Configure the Actionable Relationship Center (ARC) component on your Experience Cloud site.
    1. Open your Experience Cloud site builder.
    2. In the Builder toolbar, click the dropdown next to the page name. Select the page where you want to add the ARC component or create a page.
    3. Click ![Experience Cloud site builder component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/digital_experience_component_list_icon.png) and drag the ARC Graph component to your site page.
    4. In the ARC Graph properties panel, select the name of the relationship graph you want to display.
    5. Repeat these steps to add the ARC Details Panel and ARC Highlights Panel to the page.
5. To make your customizations available to site members, in the Builder toolbar, click **Publish**.
6. Add profiles that can access your site.
    1. On the Workspaces page, click **Administration**, then **Members**.
    2. Add the appropriate profiles to Selected Profiles.
    3. Save your work.
7. On the Administration panel, click **Settings** and activate your site.