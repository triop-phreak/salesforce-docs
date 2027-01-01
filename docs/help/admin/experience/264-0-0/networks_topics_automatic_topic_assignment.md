---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d1cdc3c3756452352ae3f208835e9560b6a006b01ea774b172f75132bed19c8
title: Automatically Assign Topics to Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_topics_automatic_topic_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_topics_automatic_topic_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af487dbabdeac9d49a832ad9da9ed6ab1dc0c25afbd7273bf794d8fe46177315
description: Transport all your hard work of organizing Salesforce Knowledge in your Experience Cloud site, and boost SEO for your Knowledge articles, by mapping topics to data categories. All articles published with a specific data category are tagged with the topics you specify. Articles added to the data category in the future are also tagged. All articles with assigned topics are included in search results.
products:
  - Experiences
release: "264"
---
# Automatically Assign Topics to Articles

Transport all your hard work of organizing Salesforce Knowledge in your Experience Cloud site, and boost SEO for your Knowledge articles, by mapping topics to data categories. All articles published with a specific data category are tagged with the topics you specify. Articles added to the data category in the future are also tagged. All articles with assigned topics are included in search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56111e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56111e54 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56111e54 ">
              <p>Manage Experiences </p>
              <p>OR</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is
                a member of the site</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56111e54 ">To set up automatic topic assignments:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56111e54 ">
              <p>Edit Topics</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Data Categories</p>
            </td>
          </tr>
        </tbody>
      </table>

To use automatic topic assignments, enable Experience Workspaces in Digital Experience Settings.

1. Open Experience Workspaces.
2. Access automatic topic assignments by clicking **Content Management** | **Topics** | **Automatic Topic Assignment**.
3. Enable **Automate Topic Assignment**.
    
    ![Enable automatic topic assignment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_automatic_assignment1.png)
4. Select a data category group and a data category.
    
    ![Select data category group and data category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_automatic_assignment2.png)
5. Add the topics that you want to assign to the articles under that data category.
    
    ![Add topics to articles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_automatic_assignment3.png)
6. Select the option to add the topics to existing articles in the data category. The topics are then assigned to all articles in all data categories under the data category group. If you don’t select this option, the topics are added only to new articles added to the data category, and the existing articles remain unchanged.
7. Click **Save**.

Take these items into consideration as you set up your topic assignment rules.

- Topic assignments are site-specific. If you use the same article in two different sites, set up automatic assignments in both sites.
- If a translation of a topic is available in Salesforce, the translated article is tagged with the corresponding translated topic. If there’s no translated topic in the system, localized articles are tagged with the base language topic.
- You can’t automatically remove topics from articles. Instead, you must manually remove topics.
- If you merge two topics, you must set up new rules.
- If you automatically add a topic to a data category, the topic is added to all articles in the data categories above it in the hierarchy. Topics aren't automatically added down a hierarchy to child data categories.
- To automatically assign topics to a newly added data category, remove all existing data categories and then publish the article. Next, add all data categories at once and republish the article.