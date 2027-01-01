---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c9e18208d5e29c9e2ef99a50c81739589cede7fefec0c15caf0179b29cc9e1e
title: Configure Your Grant Site for the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_configure_site_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_configure_site_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 656884901d2dac85ba068a86573deca09871996d227f9dd35d2f46440e45884c
description: Register your Salesforce site domain, create the Grantmaking Experience Cloud site, and configure profile access and self-registration for grantseekers.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Configure Your Grant Site for the Applicant and Grantee Support Agent

Register your Salesforce site domain, create the Grantmaking Experience Cloud site, and configure profile access and self-registration for grantseekers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2387e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2387e67 ">To create and configure an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2387e67 ">
              <p>Create and Set Up Experiences system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration system permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2387e67 ">To access and customize the Grantmaking Experience Cloud site template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2387e67 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

Before configuring the site, activate the Applicant and Grantee Support Agent. See [Activate the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_activate_grantseeker_agent.htm&release=264.0.0&type=5 "Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.").

1. Register your Salesforce site domain.
    1. From Setup, enter Sites in the Quick Find box, then select **Sites** under Sites and Domains.
    2. Click **Register My Salesforce Site Domain** and follow the prompts.
    3. On the same Sites page, turn on **Allow using standard external profiles for self-registration, user creation, and login.**
        
        This setting is required for grantseekers to create their own accounts on your site.
2. Create the Grantmaking Experience Cloud site.
    
    See [Set Up a Grantmaking Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking_site.htm&type=5&language=en_US) for complete instructions.
3. Add the required profiles to the site's member list.
    1. From Setup, enter All Sites in the Quick Find box, then select **All Sites** under Digital Experiences.
    2. Click **Workspaces** next to your Grantmaking site.
    3. Click the **Administration** tile, then select **Members**.
    4. Add the following profiles, or your own custom profiles, to the selected members list.![Site Members list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_site_members.png)
        
        - System Administrator
        - Standard Platform User
        - Customer Community Login User
        - Customer Community Plus Login User
        - Customer Community Plus User
        - Customer Community User
    5. Click **Save**.
4. Turn on self-registration for grant seekers.
    1. From Setup, enter All Sites in the Quick Find box, then select **All Sites** under Digital Experiences.
    2. Click **Workspaces** next to your Grantmaking site.
    3. Click the **Administration** tile, then select **Login & Registration**.
    4. Under Registration Page Configuration, set the following values.
        
        - **Allow customers and partners to self-register**: Enabled
        - **Profile**: Select the profile you’d like to assign to users.
        - **Account**: Leave empty.
    5. Click **Save**.