---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4db615457f30edc7b25b063e332f485e119d7d3a34397d1f710f6021b228789f
title: Give Authenticated Users Access to Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d593fd2d79abf83b7d39a5322830606467610570cb19bb9ecf934dffc6193bf0
description: Give authenticated users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Create a search page on your site and assign the profile, permission sets, and object access needed to view providers.
products:
  - Health
release: "264"
---
# Give Authenticated Users Access to Provider Search

Give authenticated users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Create a search page on your site and assign the profile, permission sets, and object access needed to view providers.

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
                or Life Sciences Cloud and the Health Cloud Customer Community or Health Cloud
                Customer Community Plus license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243754e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To view object settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To create users: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To
              assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243754e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Use Experience Builder to add a search component to a page on your site. For details, see [Add a Provider Search Page to Your Site](https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_experience_cloud_site.htm&release=264.0.0&type=5 "Enable patients to search for providers by adding a search component to an Experience Cloud site and configuring the component.").
2. Create a profile for authenticated users on your Experience Cloud site.
    1. Clone the Customer Community Plus User profile.
    2. Create a user record for authenticated users who log in to an Experience Cloud site. For Profile, select the cloned Customer Community Plus User profile.
    3. If your site uses the Criteria-Based Search and Filter component, assign the Criteria-Based Search and Filter for Experience Cloud permission set to the user record.
    4. In the administration workspace for the Experience Cloud site, in Members settings, select All under Select Profiles, and move the cloned Customer Community Plus User profile from the Available Profiles to the Selected Profiles list.
3. Configure the guest user profile on your Experience Cloud site.
    1. Create a custom permission set that gives read access to the Care Provider Searchable Field object.
    2. In Experience Builder, in General settings, under Guest User Profile, click the profile link.
    3. Click **View Users**, and then click the guest user profile.
    4. Assign your custom permission set to the guest user profile.
    5. If your site uses the Criteria-Based Search and Filter component, assign the Criteria-Based Search and Filter for Experience Cloud permission set to the guest user profile.
4. If your site uses the Criteria-Based Search and Filter component and displays search results as cards, configure the guest user profile with access required for cards.
    1. Create a custom permission set that gives read access to Omnistudio objects. See [Grant Digital Experience Guest Users Omnistudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US).
    2. Create a custom permission set that gives read access to the Healthcare Provider, Healthcare Practitioner Facility, Member Plan, Operating Hour, and Person Education objects. Also assign read access to the fields used for cards:
        
        | Object | Fields Used for Cards |
        | --- | --- |
        | Account | Name |
        | Contact | Name |
        | Care Specialty | Specialty Type |
        | Care Taxonomy | Taxonomy Type |
        | Healthcare Payer Network | Network Type |
        | Healthcare Facility Network | Gender Restriction Panel Status |
        | Healthcare Provider | Provider Type |
        | Healthcare Provider NPI | NPI |
    3. In Experience Builder, in General settings, under Guest User Profile, click the profile link.
    4. Click **View Users**, and then click the guest user profile.
    5. Assign your custom permission sets to the guest user profile.

#### See Also

- [_Salesforce Help_: Navigate Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_ui.htm&type=5&language=en_US)