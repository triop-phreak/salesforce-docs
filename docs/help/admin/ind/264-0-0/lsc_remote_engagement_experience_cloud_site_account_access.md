---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ff3b609a2f602dfec2a8a5ea832bdf851d6f3c7c5cbc980e33ffbe8039f8b83
title: Grant Accounts Access to Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_experience_cloud_site_account_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_experience_cloud_site_account_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9f5c5ea85aa90f0333be6c90cb535020cd412da745fe911fe2fd585f4fe0940
description: If needed, grant access to your Experience Cloud sites for specific permission sets or profiles in your Salesforce org. If you skip these steps, healthcare professionals (HCPs) can still join remote sessions and view presentations as guest users without logging in.
products:
  - Life Sciences
release: "264"
---
# Grant Accounts Access to Your Experience Cloud Site

If needed, grant access to your Experience Cloud sites for specific permission sets or profiles in your Salesforce org. If you skip these steps, healthcare professionals (HCPs) can still join remote sessions and view presentations as guest users without logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85233e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85233e68 ">To create of edit profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85233e68 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85233e68 ">To create an Experience Cloud Site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85233e68 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

These steps are optional. If you have one Experience Cloud site for remote engagements and for HCPs to view presentations, you only need to perform these steps one time.

1. Create a profile.
    1. Clone a standard external profile like Customer Community Plus User or Customer Community Plus Login User.
    2. Name the new profile HCP User.
    3. Save the profile.
2. Add the profile to the Experience Cloud site.
    1. From Setup, in the Quick Find box, search for and select **Feature Settings**.
    2. Go to Digital Experiences and select **All Sites**.
    3. For your site, select **Workspaces**.
    4. Select the **Administration** tile, then select **Members**.
    5. In Select Profiles, use Customer in search to narrow results.
    6. Add the profile that you created earlier to Selected Profiles.
    7. Save your changes.