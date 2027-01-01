---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d683d8b2c6d0125882bba240aed935407d1d4b5083a66fadc3134cd0ff1df0b4
title: Add a Provider Search Page to Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_search_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43066ded94bb9435548f833d0ba96b3f6f9beab60d540d59441473edd9a5d131
description: Enable patients to search for providers by adding a search component to an Experience Cloud site and configuring the component.
products:
  - Health
release: "264"
---
# Add a Provider Search Page to Your Site

Enable patients to search for providers by adding a search component to an Experience Cloud site and configuring the component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life
                Sciences Cloud and the Health Cloud Customer Community or Health Cloud Customer Community
                Plus license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87262e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87262e66 ">To use Health Cloud for Communities</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87262e66 ">
              <p>Health Cloud for Community add-on license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customer Community or Customer Community Plus add-on license</p>
            </td>

          </tr>
        </tbody>
      </table>

Digital Experiences must be enabled to complete these steps.

1. From Setup, under **Digital Experiences**, click **All Sites**.
2. Click **Builder** next to an existing site or click **New** to create a site. Complete these steps only if you're creating a new site.
    1. Select the **Customer Account Portal Template**and then click **Get Started**.
    2. Enter a name and a URL for the site.
    3. Click **Create**.
    4. Click **Builder**.
3. In the Builder navigation bar, click the dropdown next to the page name.
4. Create a page for the provider search component.
    1. Click **New Page**, select Standard, and click **New Blank Page**.
    2. Select **Flexible Layout**.
    3. Enter the **Page Name**.
    4. Enter the **URL**.
    5. Enter the **API Name**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The Builder appends the API name you enter with \_\_c so that your API name uses the appropriate format. For example, if you enter ProviderSearch, the API name for the page is ProviderSearch\_\_c.
5. On the Provider Search page, add the Provider Search component or the Criteria-Based Search and Filter component.
    
    Criteria-Based Search and Filter gives guest users the ability to search for records by multiple criteria, aggregate or filter the results, and then take actions on the results. For details see [Add the Criteria-Based Search and Filter Component to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_experience_cloud.htm&type=5&language=en_US).
6. **Publish** the Experience site.
7. Navigate to the Administration Workspace and add profiles and permission sets.
    1. In Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Select **Workspaces** next to the Provider Search Experience site.
    3. Click the Administration tile.
    4. Click **Members**.
    5. Add the System Administrator and Care Coordinator profiles to the **Selected Profiles**.
    6. Add the Health Cloud Admin, Health Cloud Permission Set License, and Health Cloud Standard permission sets to the **Selected Permission Sets**.
    7. **Save** your work.
8. On the Administration panel, click **Settings**, and **Activate** the Experience site if this is a new site.

#### See Also

- [Give Authenticated Users Access to Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_community.htm&release=264.0.0&type=5 "Give authenticated users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Create a search page on your site and assign the profile, permission sets, and object access needed to view providers.")
- [Give Guest Users Access to Provider Search](https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_enable_guest_users.htm&release=264.0.0&type=5 "Give guest users on your Experience Cloud site a way to search for healthcare providers by specialty, location, and other factors. Turn on Provider Search for guest users and assign the profile, permission sets, and object access needed to view providers.")