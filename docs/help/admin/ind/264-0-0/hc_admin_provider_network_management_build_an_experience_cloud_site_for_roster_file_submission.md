---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a899b0aa86b59e830ee693061936f776c79988cca0cbe79315c63a44f01e0e63
title: Build an Experience Cloud Site for Roster File Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_build_an_experience_cloud_site_for_roster_file_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_build_an_experience_cloud_site_for_roster_file_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048f7bf0641acde6936d79f1cfc4c5c10072bf630412745eef68b4f5b0025825
description: Create an Experience Cloud site to enable providers to submit roster files, track cases, and access related records seamlessly.
products:
  - Health
release: "264"
---
# Build an Experience Cloud Site for Roster File Submission

Create an Experience Cloud site to enable providers to submit roster files, track cases, and access related records seamlessly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
                Health Cloud for Experience Cloud Sites, Health Cloud Provider Network Management, Customer
                Community or Customer Community Plus, and Genie Data Platform Starter add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135535e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135535e68 ">To set up an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135535e68 ">
              <p>Create and Set Up Experiences </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135535e68 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135535e68 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

1. Create an Experience Cloud site.
    1. From **Setup**, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Click **New**.
    3. Choose a community template.
        
        For example, Self-service (Customer Service).
    4. Click **Get Started**.
    5. Enter a name and the URL for your provider portal.
    6. Click **Create**.
2. Activate the community and add the user profile as site member.
    1. In the Experience Workspaces, go to **Administration**, and then select **Settings**.
    2. Activate the community.
    3. Click **Preferences**.
    4. Select all the options and save your changes.
    5. In the Select Profiles section, in the Search dropdown, select **All**.
    6. From Available Profiles, move your Community User profile to the Selected Profiles list and save your changes.
3. Go to community builder and publish the community.
4. Add the Case and Case Related File record pages to the site.
    1. Select **Settings** , and then click **Navigation**.
    2. Click the ![drop down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/list_view_down_arrow_lex.png) icon next to Default Navigation, and then click **Edit**.
    3. Click **Add Menu Item** and give a name to the item.
        
        For example, create tabs called Cases and Case Related Files.
    4. Select **Salesforce Object** as the type, and select **Case** and **Case Related File** for their respective tabs.
    5. Save your changes.
5. Go back to the community builder and remove the existing components.
6. Click the ![Digital Experience Component List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/digital_experience_component_list_icon.png) icon and drag the **OmniScript for Experience Cloud** component onto the page.
7. Configure the settings for the Omniscript.
    
    - Type: HealthCloudPNM
    - Subtype: RosterFileUpload
    - Theme: Lightning
    - Language: Multi-Language

Preview and publish to show the changes on your Experience Cloud site.