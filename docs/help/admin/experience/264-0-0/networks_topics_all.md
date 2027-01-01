---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f9fe9510969489953c753dd8604a74f34633079feda15c1c33238b7e92f4c33
title: Manage Topics in Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_topics_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_topics_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff1d2a48f334de4e0eedaa172fcb67de39816fba037ef1510e136dce4c46448d
description: As the number of topics in an Experience Cloud site grows, curate them to improve usability. You can create, merge, rename, enable for content, and delete topics in one convenient location.
products:
  - Experiences
release: "264"
---
# Manage Topics in Experience Cloud Sites

As the number of topics in an Experience Cloud site grows, curate them to improve usability. You can create, merge, rename, enable for content, and delete topics in one convenient location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116221e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">To access Experience Workspaces or Experience Management page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">
              <p>Manage Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">To create topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">Create Topics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">To merge topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">Merge Topics AND Delete Topics AND Edit Topics AND Assign Topics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">To delete topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">Delete Topics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">To edit topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116221e73 ">Edit Topics</td>

          </tr>
        </tbody>
      </table>

1. In Experience Workspaces, access topics by clicking **Content Management** | **Topics**.
2. Do one of the following.
    
    - To create a topic (often with a plan to merge existing ones into it), click **New**. To boost SEO, add a name and a topic description. If you want to be able to associate the topic with native content, select **Enable for content**.
    - To combine topics, click **Merge**.
        
        Merging a topic automatically redirects existing hashtags in posts. If you merge a navigational or featured topic, the topic type, image, and any subtopic relationships are discarded. If you merge a topic with a content topic, the content associations are preserved. If you merge a topic with an inactive endorsee, the endorsement is discarded.
    - To enable up to 10 topics for content at the same time, select the topics and click **Enable for Content**.
        
        After enabling topics for content, you can associate the topics with your native content.
    - To edit a topic, click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png) and select **Edit**.
        
        If you deselect **Enable for content** when editing a topic that is associated with content, saving your changes removes the associations.
    - To see a topic detail page in your site, click the topic name.
    - To delete a topic, click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_manager3.png) and select **Delete**.
    
    If you don’t see a topic you’re looking for, you can search for it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip For sites with a global audience, you can [translate names and descriptions](https://help.salesforce.com/s/articleView?id=experience.networks_translate_topics.htm&release=264.0.0&type=5 "Use the Translation Workbench to translate topic names and descriptions in international Experience Cloud sites.") of topics.

#### See Also

- [Set Up Navigational Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_navigational.htm&release=264.0.0&type=5 "Structure your Experience Cloud site’s content and help your users find what they need with navigational topics. If your org uses data categories, community managers can link current Salesforce Knowledge articles associated with those categories to each navigational topic. If data categories aren’t enabled, administrators can add articles to each topic using Connect REST API.")
- [Set Up Featured Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_featured.htm&release=264.0.0&type=5 "Featured topics highlight current, popular conversations in your Experience Cloud site. Change them regularly to keep members up-to-date and engaged.")
- [Set Up Content Topics](https://help.salesforce.com/s/articleView?id=experience.networks_topics_content.htm&release=264.0.0&type=5 "Content topics organize your original content around common themes for your Experience Cloud site.")