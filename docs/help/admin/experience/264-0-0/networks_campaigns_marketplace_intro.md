---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e52c5278315d4fdf5d4160564d0b14347eeafbe87b3e6c63bd0476def678cc9
title: Set Up Campaign Marketplace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_campaigns_marketplace_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_campaigns_marketplace_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fce09403b51a4116a8146952b2344f93ce1b7bcc69d75be2d5089d859d1689ea
description: With Campaign Marketplace, you can provide the structure and guidance necessary for partners to successfully execute campaigns. Channel marketers can create and share marketing campaigns, guidelines, and assets with partners. They can also customize the look and feel of the marketplace and highlight information that is important to partners. Partners can then choose which campaigns work best for them. This feature is available in Experience Builder sites and Lightning Bolt Solutions.
products:
  - Experiences
release: "264"
---
# Set Up Campaign Marketplace

With Campaign Marketplace, you can provide the structure and guidance necessary for partners to successfully execute campaigns. Channel marketers can create and share marketing campaigns, guidelines, and assets with partners. They can also customize the look and feel of the marketplace and highlight information that is important to partners. Partners can then choose which campaigns work best for them. This feature is available in Experience Builder sites and Lightning Bolt Solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90956e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">To create campaigns.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">“Create on Campaigns”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">To read campaigns and use Campaign Marketplace.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">“Read on Campaigns”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">To edit campaigns.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">“Edit on Campaigns”</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">To create or customize page layouts and record types.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90956e70 ">“Customize Application”</td>

          </tr>
        </tbody>
      </table>

Enable your channel marketers to promote pre-approved campaigns. Let partners browse, signup for, and run campaigns in just a couple of easy steps. When a partner clicks **Sign Up** on a campaign they want to run, a child campaign record is created from the original campaign. Partners can access all assets associated with the campaign and customize it to fit their brand. You must have a Partner Community license or use Distributed Marketing to use Campaign Marketplace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note We recommend that you define your campaign hierarchy before completing these steps. Think about how you can organize your campaign hierarchy to optimize reporting on campaigns. You can organize them by channel programs and levels or you can organize them by region.

1. Go to **Customize** | **Campaigns** | **Page Layouts**.
2. Create 2 channel marketing page layouts: one for the channel marketer and one for the partner profiles in your partner site.
3. Go to **Customize** | **Campaigns** | **Record Types** and create a record type called Channel Marketing.
4. Go to **Campaigns** | **Create New View** and create a campaign list view called Campaign Marketplace.
5. Create campaigns for your partner users using the Channel Marketing record type.
6. Configure your campaign marketplace in Experience Builder.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Campaign Marketplace

![Campaign Marketplace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/campaign_marketplace.png)

Add filters to your list view to create different categories, such as Recommended and High ROI. Create multiple categories, and display them as tabs to make it easier for partners to search for the campaigns they need. You can also add a custom image to your campaign with the new campaign image field.

#### See Also

- [Best Practices for Campaign Marketplace](https://help.salesforce.com/s/articleView?id=experience.networks_campaign_marketplace_best_practice.htm&release=264.0.0&type=5 "Looking for best practices and use cases to help you get the most out of Campaign Marketplace? You’ve come to the right place.")
- [Campaign Marketplace](https://help.salesforce.com/s/articleView?id=experience.rss_campaign_marketplace.htm&release=264.0.0&type=5 "With Campaign Marketplace, you can provide the structure and guidance necessary for partners to successfully execute campaigns. Channel marketers can create and share marketing campaigns, guidelines, and assets with partners. Partners can then choose which campaigns work best for them.")