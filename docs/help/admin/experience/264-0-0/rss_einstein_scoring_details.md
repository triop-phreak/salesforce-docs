---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854e9a26918990314dedb77ea1f261dc1a1f5a25c0eba41419b614d8a1d7440a
title: Einstein Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_einstein_scoring_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_einstein_scoring_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2dbb49f2a979976dade701860d5826b29ad1f670d41fb170c9f7db6e44cebe3
description: Partners can see how well their leads score according to your company’s conversion patterns. Get Einstein Lead Scoring by adding the Einstein Scoring component to the detail pages of partners’ leads in Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Einstein Scoring

Partners can see how well their leads score according to your company’s conversion patterns. Get Einstein Lead Scoring by adding the Einstein Scoring component to the detail pages of partners’ leads in Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47930e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47930e69 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47930e69 ">
              <p>Create and Set Up Experiences AND Be a member of the
                site</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Setup and Configuration AND Be a member of
                the site AND Be an experience admin, publisher, or builder in
                that site</p>
            </td>

          </tr>
        </tbody>
      </table>

To give partners access to these features, you must also set up Einstein Lead Scoring. Then, verify the required steps for adding the Einstein Scoring component in your Experience Cloud site. Not all steps are required for all templates.

1. If Einstein Scoring isn’t preconfigured in your Experience Cloud template, add it.
    
    Einstein Scoring is only available for the Lead object detail page.
    
    1. Either [Create Object Pages for Leads](https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&type=5&language=en_US) or [Edit Object Pages for Leads](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US) that you’re already using.
    2. From the Component menu, drag the **Einstein Scoring** component to the Lead detail page.
        
        The component displays best in a narrow page column.
2. If navigation for Einstein Scoring isn’t preconfigured in your Experience Cloud template, add the Einstein Scoring detail page to the site’s navigation menu. From the Settings menu, click **Navigation** and [edit the navigation menu where you want partners to locate the page](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US).
3. [Publish the changes to your site](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Einstein Scoring component:

![A lead score showing company and zip code indicating a possible conversion and source and country indicating unlikely conversion.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/prm_lead_scoring.png)

#### See Also

- [Set Up Einstein Lead Scoring for Partners](https://help.salesforce.com/s/articleView?id=slack.prm_lead_scoring_for_partners.htm&type=5&language=en_US)