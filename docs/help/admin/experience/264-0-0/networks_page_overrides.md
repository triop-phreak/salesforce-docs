---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5297346d2f4e180e223647bd34591f5d324831abfdcd0426477e25f9ab66b58
title: Override Default Pages in Your Salesforce Tabs + Visualforce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_page_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_page_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5435de2aecc4856a587f3402461974dfb221a494c798ee71d6a1f3981be1edf
description: For Salesforce Tabs + Visualforce sites, you can use company-branded Home and Service Not Available pages by overriding the standard pages in your site.
products:
  - Experiences
release: "264"
---
# Override Default Pages in Your Salesforce Tabs + Visualforce Site

For Salesforce Tabs + Visualforce sites, you can use company-branded Home and Service Not Available pages by overriding the standard pages in your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33732e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33732e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33732e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33732e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33732e70 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note These settings don’t apply to Experience Builder sites or Site.com sites.

- [Use a Custom Home Page in Your Salesforce Tabs + Visualforce Site](https://help.salesforce.com/s/articleView?id=experience.networks_custom_community_home.htm&release=264.0.0&type=5 "Personalize the standard Salesforce Tabs + Visualforce site home page with company branding by using a custom Visualforce or Site.com Studio page.")
- [Use a Custom Service Unavailable Page in Your Salesforce Tabs + Visualforce Site](https://help.salesforce.com/s/articleView?id=experience.networks_custom_sna_page.htm&release=264.0.0&type=5 "On rare occasions, if your Salesforce Tabs + Visualforce site isn’t available because of a service outage, Salesforce displays a generic Service Not Available page with Lightning Platform branding. You can replace this page with a custom company-branded static resource page for a personalized user experience for your Salesforce Tabs + Visualforce site members.")

You can override other default pages in the Site Details settings for your Salesforce Tabs + Visualforce site. To do this, open Experience Workspaces. Under Administration, click **Pages** and then click **Go to Force.com**. For Salesforce Tabs + Visualforce sites, page selections in Administration automatically override any previously specified page selections in the Site Details settings.