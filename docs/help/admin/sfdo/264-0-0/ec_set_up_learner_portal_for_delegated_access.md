---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d81b9f91ea07511e2e7f81435030b81323d9593f60bc1119328b054699a5d561
title: Set Up Your Learner Portal for Delegated Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learner_portal_for_delegated_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learner_portal_for_delegated_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3a2d5689fcbba083f1d9be1d67ab376da99d3b5d74302595960a44c01959b84
description: Use Experience Builder to create a My Proxies page, add the My Proxies component to it, configure portal navigation, and publish the updated learner portal.
products:
  - Education
release: "264"
---
# Set Up Your Learner Portal for Delegated Access

Use Experience Builder to create a My Proxies page, add the My Proxies component to it, configure portal navigation, and publish the updated learner portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud license and the Revenue Cloud Billing license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d126871e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126871e72 ">To set up your learner portal for delegated access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126871e72 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- To create an Experience Cloud site, first turn on Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).
- Become a site member as a Salesforce admin, Experience admin, publisher, or builder.
- To configure pages and components, and control access to them, set up a learner portal. See [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&language=en_US).

To set up your learner portal for delegated access:

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Create a site or open an existing site.
    1. To create an Experience Cloud site, see [Create an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&language=en_US).
    2. To use an existing Experience Cloud site, click **Workspaces** for the site.
3. Under My Workspaces, click **Builder**.
4. Add and configure a My Proxies page.
    1. At the top of the page, click the Page Properties icon, and then select **\+ New Page**.
    2. Select **Standard Page**, select a layout, and then click **Next**.
    3. Enter My Proxies as the name, enter a URL, and click **Create**.
    4. On the My Proxies page, click the Page Properties icon.
    5. In the upper-left corner, click **Components**. Find the My Proxies component, and then drag it to the My Proxies page.
        
        We recommend the name My Proxies, but you can change it to suit your institution’s needs.
5. Configure the theme navigation menu.
    1. Click the theme navigation menu to view its settings.
    2. Set Max Items to Display to the number of menu items to show.
    3. Click **Edit Default Navigation**, and then select **Add Menu Item**.
    4. Configure the menu for My Proxies:
        
        | Field | Value |
        | --- | --- |
        | Name | My Proxies |
        | Type | Site Page |
        | Page | My Proxies |
    5. Save your changes.
6. Apply additional customizations as required, and then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).