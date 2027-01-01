---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f394b86c4e3903dd2eaca2a0b5dbaeff2bcbfb607f100d74f6edb29b5c60f71
title: Enhanced List View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_enhanced_list_view_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_enhanced_list_view_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89c4636bc7afdfe13744947c3fab1ac4035753db10dd346abb48fb401267160f
description: Partners can better prioritize selling when they can see activity frequency metrics for their contacts, leads, and opportunities, and get insights on their deal health. Use the Enhanced List View component to give partners access to Contact Intelligence View, Lead Intelligence View, and Pipeline Inspection from their Experience Cloud sites.
products:
  - Experiences
release: "264"
---
# Enhanced List View

Partners can better prioritize selling when they can see activity frequency metrics for their contacts, leads, and opportunities, and get insights on their deal health. Use the Enhanced List View component to give partners access to Contact Intelligence View, Lead Intelligence View, and Pipeline Inspection from their Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for partners in Experience Cloud <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a>, accessed through Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales Cloud or Service Cloud. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a> is required for each partner user.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95751e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95751e69 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95751e69 ">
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

To give partners access to these features, you must also complete basic Contact Intelligence, Lead Intelligence, and Pipeline Inspection setup requirements. Requirements include assigning corresponding permission sets. Then, verify which steps you must complete based on when you create your site, the features you choose to enable, and the Experience Cloud template you’re using. Not all steps are required for all templates.

1. If the feature you want to enable isn’t preconfigured in your Experience Cloud template, create a page for it.
    
    We recommend creating a separate page for each Enhanced List View feature (Contact Intelligence View, Lead Intelligence View, Pipeline Inspection). Only one feature can be displayed per component, and the Enhanced List View component displays at full screen.
    
    1. [Create a Standard Page with a flexible layout](https://help.salesforce.com/s/articleView?id=experience.community_builder_create_page.htm&type=5&language=en_US).
    2. From the Component menu, drag the **Enhanced List View** component to the page, and select it.
    3. In the property editor, configure the properties for the component
        
         
        | Property | Details |
        | --- | --- |
        | Object | Select the object that corresponds with the feature you want to add to this page (Contacts, Leads, or Opportunities) |
2. If navigation for the feature you want to enable isn’t preconfigured in your Experience Cloud template, add the Enhanced List View page to the site’s navigation menu. From the Settings menu, click **Navigation** and [edit the navigation menu where you want partners to locate the page](https://help.salesforce.com/s/articleView?id=experience.rss_setup_nav_menu.htm&type=5&language=en_US).
3. Repeat steps 1–2 for each Enhanced List View feature (Contact Intelligence View, Lead Intelligence View, Pipeline Inspection) that you want to add a page for.
4. [Publish the changes to your site](https://help.salesforce.com/s/articleView?id=experience.community_designer_publish.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

Enhanced List View component for Pipeline Inspection:

![Pipeline Inspection view of a partners opportunities, showing the activity metrics for an opportunity, including a high score, the days to close, and upcoming and recent activity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/pi_activity_no_callouts.png)

#### See Also

- [Set Up Contact Intelligence View and Lead Intelligence View for Partners](https://help.salesforce.com/s/articleView?id=slack.salesforce_prm_setup_ci_li.htm&type=5&language=en_US)
- [Set Up Pipeline Inspection for Partners](https://help.salesforce.com/s/articleView?id=slack.salesforce_prm_setup_pi.htm&type=5&language=en_US)