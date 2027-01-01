---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf25f6d9a8d1927f6c78d36cacbb9f42b1d5a9a5132fcf0b8f09cfb31f95fc7
title: Add the Criteria-Based Search and Filter Component to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e52e02fa763302c7af480dcdc618d07764470ba4eaa26f4facd51b5f3c017763
description: Enrich the search experience for customers and business partners. Give authenticated and guest users the ability to search for records by multiple criteria, view detailed results, aggregate or filter the results, and select multiple records at once to take bulk actions. Add style to your search page by applying a theme with fonts and colors that match your site design or brand.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Criteria-Based Search and Filter Component to an Experience Cloud Site

Enrich the search experience for customers and business partners. Give authenticated and guest users the ability to search for records by multiple criteria, view detailed results, aggregate or filter the results, and select multiple records at once to take bulk actions. Add style to your search page by applying a theme with fonts and colors that match your site design or brand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3328e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To use Criteria-Based Search and Filter on Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Criteria-Based Search and Filter for Experience Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To create or clone profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To create users: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Manage Internal Users </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3328e70 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

## Add the Search Component to a Page

1. In a new or existing Experience Cloud site, create a standard page for searching, add it as a menu item, and make the page publicly available.
2. From the list of standard components, drag **Criteria-Based Search and Filter** onto the page canvas.
3. Select active search configurations for the site.
    1. Select the Criteria-Based Search and Filter component.
    2. In the Properties pane, for Search Configurations, click **Select...**.
    3. Move active search criteria configurations from the Available list to the Selected list and then click **OK**.
        
        You can add up to 5 active search configurations to a page. The site displays each configuration on a separate tab.
4. To change the look and feel of the search experience, choose or customize a theme.

## Give Authenticated Users Access to Your Search

1. Clone the Customer Community Plus User profile.
2. Create a user record for authenticated users who log in to an Experience Cloud site. For Profile, select the cloned Customer Community Plus User profile.
3. Assign the Criteria-Based Search and Filter for Experience Cloud permission set to the user record.
    
    For guidance about the object and field level access typically required in search configurations for your product, see your product documentation.
4. In the administration workspace for the Experience Cloud site, in Members settings, select the cloned Customer Community Plus User profile.
5. To make a search result action available to authenticated users, set its visibility to **Internal and Partner Users** or **Internal, Partner and Guest Users**. See [Create a Search Action](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&release=264.0.0&type=5 "Configure flows, Lightning web components, or Omniscripts as actions.").

## Give Guest Users Access to Your Search

1. Create a custom permission set that gives read access to the searchable object.
    
    For guidance about the object and field level access typically required in search configurations for your product, see your product documentation.
2. If your site displays search results as cards, create a custom permission set that gives read access to OmniStudio objects. See [Grant Digital Experience Guest Users Omnistudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US).
3. Configure the guest user profile for your site. In Experience Builder, in General settings, under Guest User Profile, click the profile link. Click **View Users**, and then click the guest user profile. Assign your custom permission sets and the Criteria-Based Search and Filter for Experience Cloud permission set to the guest user profile.
4. Create a sharing rule for the searchable object. Select the Rule Type **Guest user access, based on criteria**. For criteria, enter Created by Starts with 005. Then add criteria to filter publicly available records as needed. Without additional criteria, all the searchable object records are publicly available. Share with the guest user record. Set the Access Level to **Read Only**.
5. To make a search result action available to guest users, set its visibility to **Internal, Partner and Guest Users**. See [Create a Search Action](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&release=264.0.0&type=5 "Configure flows, Lightning web components, or Omniscripts as actions.").

## Review Member Settings and Publish Your Site

1. In the administration workspace for your site, in Members settings, make sure the correct profiles and permission sets are selected. In Emails settings, select or clear Send welcome email based on whether you want to send emails to new users after the site is activated.
2. Preview your site, and then publish it.
3. Activate the site.

#### See Also

- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)
- [Securely Share Your Experience Cloud Sites with Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&type=5&language=en_US)
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)
- [Create Guest User Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_guest.htm&type=5&language=en_US)