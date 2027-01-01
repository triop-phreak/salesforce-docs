---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef0116e427e25e2e71e16e59f3613b0f7ebeccaed9773577fab92476f2a4f1a2
title: Set Up Navigational Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_topics_navigational.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_topics_navigational.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd77a9794dec6e8a6ba2a9da74e0bd1de701bf4f33801bcdbb176868f35ed7b9
description: Structure your Experience Cloud site’s content and help your users find what they need with navigational topics. If your org uses data categories, community managers can link current Salesforce Knowledge articles associated with those categories to each navigational topic. If data categories aren’t enabled, administrators can add articles to each topic using Connect REST API.
products:
  - Experiences
release: "264"
---
# Set Up Navigational Topics

Structure your Experience Cloud site’s content and help your users find what they need with navigational topics. If your org uses data categories, community managers can link current Salesforce Knowledge articles associated with those categories to each navigational topic. If data categories aren’t enabled, administrators can add articles to each topic using Connect REST API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44781e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">To access Experience Workspaces or Experience Management page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">
              <p>Manage Experiences</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is
                a member of the site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">To set up navigational topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">
              <p>Create Topics</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Edit Topics</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">To add articles to topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44781e73 ">
              <p>View Data Categories</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on related article types</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Topics for Objects in the Quick Find box, then select **Topics for Objects**.
    
    1. In Classic Knowledge, enable topics for all the article types you want to include.
    2. In Lightning Knowledge, enable topics for Knowledge.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Enabling topics disables public tags on articles. Personal tags aren’t affected.
2. Open Experience Workspaces.
3. In Experience Workspaces, access navigational topics by clicking **Content Management** | **Topics** | **Navigational Topics**.
4. In the text box at right, enter a topic name, and click **Add**. Want to add subtopics? After you add a topic, choose your topic from the dropdown menu (under Show subtopics of). To add a subtopic, add another topic and click **Add**. You can add up to two levels of subtopics for each parent topic.
5. If your org uses data categories, hover over the navigational topic name, and click ![Add articles icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_add_articles.png). Select a Data Category Group, then select the categories you want to add to the topic, and click **Add Articles & Close Window**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)
    
    Important This process adds only current articles to a topic. To add new articles, return to Experience Workspaces and repeat the previous step.
6. Hover over a topic name, and click ![Edit topic icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_edit_topics.png). Then click **Upload banner image** and select an image that appears across the top of the topic page.
    
    Banner images are scaled to 1400 x 180 pixels. To prevent distortion, create image files with those dimensions.
    
    To ensure guest users can see navigational topic images in your site, select Let guest users view asset files and CMS content available to the site in **Administration** | **Preferences** in Experience Workspaces. This selection also allows guest users to see images associated with recognition badges, site branding, and account branding.
7. Repeat steps 4–6 to create several navigational topics for your site. Then click **Save**.
8. Use subtopics to further categorize your content. Associate articles for each set of subtopics for a more granular organization.
    
    This table shows the maximum number of navigational topics and subtopics you can create in the UI of a Customer Service site.
    
     
    | Level | Maximum Number of Entries |
    | --- | --- |
    | One (parent) | 25 |
    | Two (subtopic) | 10 |
    | Three (subtopic) | 10 |
    
    With Connect REST API or Connect in Apex, you can create an additional five levels, each with 10 subtopics, for a total of 2,775 navigational topics.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip To edit navigational topics, hover over a topic name.

- To move a topic up or down, click the arrows at left.
- To rename or remove a topic, change its banner image, or remove assigned articles, click ![Edit topic icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_edit_topics.png).

#### See Also

- [See Your Site’s Topics and Subtopics in One Place](https://help.salesforce.com/s/articleView?id=experience.networks_topic_catalog.htm&release=264.0.0&type=5 "You’ve gone through the exhaustive task of adding topics and various levels of subtopics to your Experience Cloud site’s content. Now you want your site members to see all the organized topics in one place, so they can navigate to any subject their hearts desire. Fear not! They can see everything in your site’s topic catalog.")