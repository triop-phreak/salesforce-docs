---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2013d03448afedcd2b618b9ddd534996f9e3e06bf2af815cf64afe0cf8034ec
title: Use a Custom Home Page in Your Salesforce Tabs + Visualforce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_custom_community_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_custom_community_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e014dde5b96afb377ccebb40ac1e2de4a91a263713c613c2a8567663540fc4f
description: Personalize the standard Salesforce Tabs + Visualforce site home page with company branding by using a custom Visualforce or Site.com Studio page.
products:
  - Experiences
release: "264"
---
# Use a Custom Home Page in Your Salesforce Tabs + Visualforce Site

Personalize the standard Salesforce Tabs + Visualforce site home page with company branding by using a custom Visualforce or Site.com Studio page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20437e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20437e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20437e70 ">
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

The Salesforce Tabs + Visualforce home page is shown to unauthenticated users in a public site and it allows you to specify a landing page for guest users without setting up redirects. This page is also known as your Active Site Home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note This setting doesn’t apply to Experience Builder sites.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**. Click **Workspaces** for the site you’d like to access.
2. Click **Administration** | **Pages**.
3. For the Home page:
    1. Select the page type: **Visualforce** or **Experience Builder** (to select a published Site.com Studio page).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
        
        Note If you select **Experience Builder**, only published Site.com Studio pages are included in the search results. You can’t select pages from Experience Builder.
    2. Enter the name of the page or leave the field blank to get a list of available options.
    3. Click ![Lookup search icon for custom login page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lookup.png), then click the name of the page in the search results to select it.
4. Click **Save**.

For Salesforce Tabs + Visualforce sites, page selections in Administration automatically override any previously specified page selections in the Site Details properties.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

When an internal user clicks a link to a Salesforce Tabs and Visualforce site from All Sites or from App Switcher, they’re directed to the site's Classic view and Aloha tabs instead of the site's home page. To direct internal users to the Salesforce Tabs and Visualforce Home page, either create a custom switcher url or define a URL redirect on the Site Detail page of the Salesforce Tabs and Visualforce site.