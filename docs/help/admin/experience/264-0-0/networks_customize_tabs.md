---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ded710d131ace0db4544ac9134efbc9a726fce4028ebc9b4610861cdcdef1b6d
title: Add Tabs to Your Salesforce Tabs + Visualforce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_customize_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_customize_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dca0bbd49971dea60d6334aee7fe8c1ad5860bbd9f421879028cb5dcfe9973f
description: If you’re using the Salesforce Tabs + Visualforce template, you can add tabs to your site.
products:
  - Experiences
release: "264"
---
# Add Tabs to Your Salesforce Tabs + Visualforce Site

If you’re using the Salesforce Tabs + Visualforce template, you can add tabs to your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121876e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121876e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121876e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121876e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121876e70 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip If you want to use all custom pages in your site, you can choose to hide tabs.

Before you begin, keep these things in mind:

- Enable the tabs that are required for the type of activity you’re performing in this site. For example, sharing accounts and opportunities with your partners or sharing cases and solutions with customers who need support. Don’t clutter your site with tabs that users don’t need.
- Profiles control access to tabs. If a profile doesn’t have access to a tab, the tab is hidden for that profile in the site. In that case, you must manually expose the tabs in the profiles for your site members so that they can see the tabs in the site.
- Lightning Component tabs aren’t supported in Experience Cloud sites.
- Chatter Free users in your site don’t see any tabs except the Chatter tab.

After you identify the features you want your site members to see, you can expose those features by choosing the corresponding tabs during setup. The tabs that you select also determine site navigation in the Salesforce mobile app.

1. Open Experience Workspaces.
2. Click **Administration** | **Tabs**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip If you’re using one of the preconfigured templates instead of Salesforce Tabs + Visualforce, the **Tabs** page is hidden by default. To display the page, click **Administration** | **Preferences**, then select **Show all settings in Site Management** or **Show all settings in Experience Workspaces**.
3. Select the tabs to include in your site from the Available Tabs list. To select multiple tabs, press CTRL.
4. To add a tab, click **Add**. To remove a tab, select it in the Selected Tabs list and click **Remove**.
5. To change the order that the tabs display, click **Up** or **Down**.
    
    The tab at the top of the list is the landing tab for the site. When members access the site, it’s the first tab they see.
    
    If members don't have access to the site landing tab, they see the first tab that they have access to from the selected site tabs. If they don’t have access to any of the tabs, they see the Home tab.
6. Click **Save**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important Changing from the Salesforce Tabs + Visualforce template to an Experience Builder–based template removes all tabs from your site.

#### See Also

- [Customize Salesforce Tabs + Visualforce Sites](https://help.salesforce.com/s/articleView?id=experience.networks_customize.htm&release=264.0.0&type=5 "Update basic site settings like your site URL, site name, members, login options, and general preferences in the Administration tile of Experience Workspaces.")
- [Rename the Chatter Tab](https://help.salesforce.com/s/articleView?id=experience.networks_rename_chatter_tab.htm&release=264.0.0&type=5 "Most likely, many of your Experience Cloud site members use the Chatter tab as their home base. You can customize it to meet your company's branding.")