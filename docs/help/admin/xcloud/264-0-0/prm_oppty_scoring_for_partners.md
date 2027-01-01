---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eca6e194973dcbf5c97e3e114c5aa9cfd9f978f5483e0772187114640531847
title: Set Up Einstein Opportunity Scoring for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/prm_oppty_scoring_for_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.prm_oppty_scoring_for_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 059dd0ecf4519ecb38c83d18fc0e8e48f889bb222051d65334dad3c917c55e1e
description: Give your partners access to scores that help them focus on the right deals. Turn on Einstein Opportunity Scoring, assign permission sets, and verify whether your site developer must add opportunity scores to your Experience Cloud site pages and list views.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Einstein Opportunity Scoring for Partners

Give your partners access to scores that help them focus on the right deals. Turn on Einstein Opportunity Scoring, assign permission sets, and verify whether your site developer must add opportunity scores to your Experience Cloud site pages and list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11097e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11097e86 ">To enable and configure Sales Cloud Einstein:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11097e86 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_tip.png)

Tip Check out this feature in Sales Cloud Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Sales Cloud Features With Sales Cloud Go.](https://help.salesforce.com/s/articleView?id=sales.sales_basics_sales_cloud_setup.htm&type=5&language=en_US)

1. Turn on Einstein Opportunity Scoring.
    1. From Setup, in the Quick Find box, enter PRM, and then select **Partner Productivity**.
    2. From the Turn on Einstein Opportunity section, click **Go to Einstein Opportunity Scoring**.
    3. From the Einstein Opportunity Scoring page, click **Setup** and [complete the setup flow](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_opportunity_scoring.htm&type=5&language=en_US).
2. Assign the appropriate Sales Cloud Einstein permission set to the person developing your Experience Cloud site from Digital Experiences and partners who you want to see the scores.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. [Select who can use Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&type=5&language=en_US) and verify that it’s assigned to your Experience Cloud site developer.
    
    1. Select the Sales Cloud Einstein for Partners permission set and assign it to partners.
3. Add the opportunity score field to your opportunity list views, and work with your Experience Cloud site developer to add opportunity scores to your Experience Cloud page layouts.