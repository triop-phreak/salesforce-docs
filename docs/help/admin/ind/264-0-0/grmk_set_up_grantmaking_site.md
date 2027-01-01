---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d9c5f2abc6c0083be87b136c819e00e3240b20a18d7805cdf40c9899e824bbd
title: Set Up a Grantmaking Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_set_up_grantmaking_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57d812f42fac99a51c6444c4b593f7e7c565eb8342202dcca4bc4472c3d32aa6
description: Build a Grantmaking site with Experience Cloud so your stakeholders can view your funding opportunities and manage their applications.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up a Grantmaking Experience Cloud Site

Build a Grantmaking site with Experience Cloud so your stakeholders can view your funding opportunities and manage their applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7988e71">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7988e71 ">To set up an Experience Cloud site:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7988e71 ">
                <p>Create and Set Up Experiences system permission</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and
                  Configuration system permission</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7988e71 ">To access and customize the Grantmaking Experience Cloud site template:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7988e71 ">Grantmaking Manager permission set</td>

            </tr>
          </tbody>
        </table>

To set up sites, make sure that you have enabled and configured Experience Cloud in your org. To use the Grantmaking Experience Cloud template, turn on Chatter in your org.

Refer to [Considerations for Grantmaking Automation](https://help.salesforce.com/s/articleView?id=ind.grmk_considerations_for_automation.htm&release=264.0.0&type=5 "Learn about Grantmaking details, such as the API name for the budget component and budget states, to use when configuring Flow Builder or Omnistudio automation.") when building automation for your site by using Flow Builder or Omnistudio.

You can use the predefined Grantmaking Experience Cloud Aura template to create a site for applicants and reviewers. You can also use an existing site in your org or create a site and add the Grantmaking and Budget Management objects to the site. Contact your account executive to learn which Experience Cloud license fits your needs.

1. From Setup, in the Quick Find box, enter Sites, and then select **All Sites** under Digital Experiences.
2. Click **New**.
3. Select the **Grantmaking** template, and click **Get Started**.
4. Enter a name and a URL for the site.
5. Click **Create**.
6. To customize and design your site, from Workspaces, click **Builder**.
7. Preview and test the site.
8. To finalize your changes, click **Publish**.
9. Add the profiles and permission sets for grantseekers and reviewers. From Workspaces, click **Administration**, and then click **Members**.
    
    Include the Grantmaking for Experience Cloud and Grantmaking Application Management by External User permission sets. See [Experience Cloud Site User Permissions](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking_site.htm&release=264.0.0&type=5 "Assign the Grantmaking for Experience Cloud permission set to site users to give them access to Grantmaking records.").
10. Click **Emails**, and choose whether the site sends a welcome email when you activate it.
11. Click **Settings**, and then click **Activate**.
    
    The site stays Under Construction until you activate it. Publishing updates the site, but grantseekers can't open it until it's active.
12. Give unauthenticated guest users access to Funding Opportunity records so grantseekers can view funding opportunities before they log in. See [Turn On Guest User Access to a Grantmaking Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.psc_turn_on_guest_user_access.htm&release=264.0.0&type=5 "Make funding opportunities (and other grantmaking objects) available on sites for guest users in your Salesforce org.").

## Experience Cloud Site User Permissions

Assign the Grantmaking for Experience Cloud permission set to site users to give them access to Grantmaking records.

The Grantmaking for Experience Cloud permission set provides your site users with access to Grantmaking objects, fields, and features. Review this permission set to learn which Grantmaking objects are available in Experience Cloud.

#### See Also

- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)
- [Securely Share Your Experience Cloud Sites with Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&language=en_US)