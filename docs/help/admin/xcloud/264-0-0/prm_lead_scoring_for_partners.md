---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d99db21b842403e063155cb37c9ad5a3489113b403f398ff819905624675485
title: Set Up Einstein Lead Scoring for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/prm_lead_scoring_for_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.prm_lead_scoring_for_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1817a5e3ec8965bfa2ce6ccee2ce56f9c904216cd7433241c7c7bdc14cfb2ac6
description: Give channel managers and partners access to scores that help to prioritize leads. Turn on Einstein Lead Scoring, assign permission sets, and verify whether your site developer must add the Einstein Scoring component to the Lead detail page in your Experience Cloud site.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Einstein Lead Scoring for Partners

Give channel managers and partners access to scores that help to prioritize leads. Turn on Einstein Lead Scoring, assign permission sets, and verify whether your site developer must add the Einstein Scoring component to the Lead detail page in your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16437e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16437e86 ">To enable and configure Sales Cloud Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16437e86 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_tip.png)

Tip Check out this feature in Sales Cloud Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Sales Cloud Features With Sales Cloud Go.](https://help.salesforce.com/s/articleView?id=sf.sales_basics_sales_cloud_setup.htm&language=en_US)

1. Turn on Einstein Lead Scoring.
    1. From Setup, in the Quick Find box, enter PRM, and then select **Partner Productivity**.
    2. From the Turn on Einstein Opportunity section, click **Go to Einstein Lead Scoring**.
    3. Turn on Einstein Lead Scoring.
2. Assign the appropriate Sales Cloud Einstein permission sets to channel managers, site developers, and partners.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. [Select the appropriate Sales Cloud Einstein permission set for your Salesforce edition](https://help.salesforce.com/s/articleView?id=sf.einstein_sales_setup_select_users.htm&language=en_US) and verify that it’s assigned to any channel managers who you want to see leads scores, and the site developer who’s building your Experience Cloud site.
    
    1. Select the Sales Cloud Einstein for Partners permission set and assign it to partners.
    
    After steps 1-2 are complete, channel managers can see lead scores on their leads and in their PRM reports and dashboards. Site developers can see the Einstein Scoring component in Experience Builder to add it to Experience Cloud sites.
3. [Engage your site developer to add the Einstein Scoring component to your Experience Cloud site](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_ec_templates.htm&release=264.0.0&type=5 "Some Experience Cloud templates come with configured Partner Relationship Management (PRM) features. The steps for adding each feature to your site depend on which features you’re enabling, which Experience Cloud template you’re using, and the Salesforce release in which you create your site.").
    
    Some templates require less setup than others.

After setup is complete, partners can see lead scores on lead detail pages from Experience Cloud sites..