---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b073b9b081571f67510db7f3a33296f581dda9c302a2b9d301316addb103349a
title: Enable Digital Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20edf4a8c4d2cd48bda5b23c96e9cc2cccfe8149e57888a633c60c8df89ea1f9
description: Enabling digital experiences is the first step to creating an Experience Cloud site, whether you’re building a community, portal, help center, or website. You also need to enable digital experiences when setting up Commerce Cloud, Financial Services Cloud, Health Cloud, and Work.com.
products:
  - Experiences
release: "264"
---
# Enable Digital Experiences

Enabling digital experiences is the first step to creating an Experience Cloud site, whether you’re building a community, portal, help center, or website. You also need to enable digital experiences when setting up Commerce Cloud, Financial Services Cloud, Health Cloud, and Work.com.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69695e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69695e79 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69695e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note After you enable digital experiences, you can’t disable it. If your org’s access to Experience Cloud is suspended for non-payment, all your sites are deactivated, including the ones in Preview. When Experience Cloud is re-enabled, all sites are inactive. You can activate them, but you can’t return to the Preview state.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **Digital Experiences** | **Settings**.
2. Select **Enable Digital Experiences**.
    
    Your digital experiences domain is shown. It includes your My Domain name in the format MyDomainName.my.site.com for production orgs.
3. Click **Save**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)
    
    Warning Review these considerations about access after enabling digital experiences.
    
    - After enabling digital experiences, you can create external-facing sites that are associated with accounts. External user contact records are visible to all other external users associated with the same account, unless the default external access for contacts is set to Private.
    - In Salesforce orgs created before February 8, 2024 that enabled digital experiences before the “Enable Secure Roles Behavior and Update Sharing Group References in Production” release update was enforced Winter ’26, record access was automatically extended to external members. Records previously accessible to Roles and Subordinates are available to Roles, Internal and Portal Subordinates. Opening up access to the site and portal subordinates could expose your org’s data to external users. To secure your sites, use the Convert External User Access Wizard to help ensure that no records or folders are shared with external users. For more information, see [Use the Convert External User Access Wizard](https://help.salesforce.com/s/articleView?id=platform.customer_portal_access_wizard.htm&language=en_US).
    - In all orgs created on February 8, 2024 or later and in all orgs that enabled digital experiences after Winter ’26, access is secure by default. Records shared with the Roles and Internal Subordinates group through sharing rules or other mechanisms remain accessible only to internal users.

If you have the Create and Set Up Experiences permission, you can now create experiences.

- In Experience Builder sites and Lightning Experience, the App Launcher lets members switch between their Salesforce org and experiences that they’re a member of.
- In Salesforce Tabs + Visualforce sites and Salesforce Classic, the global header lets users switch between their Salesforce org and experiences that they're a member of.

#### See Also

- [Enable the Global Header for Salesforce Tabs + Visualforce Sites](https://help.salesforce.com/s/articleView?id=experience.networks_enable_global_header.htm&release=264.0.0&type=5 "In Salesforce Tabs + Visualforce site and Salesforce Classic, the global header lets you switch between your sites and your Salesforce org.")
- [Enable the App Launcher in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_enable_app_launcher.htm&release=264.0.0&type=5 "Display the App Launcher in Experience Builder Sites to make it easy for members to move between their sites and their Salesforce org. This functionality is available in any site based an Experience Builder site template or Lightning Bolt solution.")