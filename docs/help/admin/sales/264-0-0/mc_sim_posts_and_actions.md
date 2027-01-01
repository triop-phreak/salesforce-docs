---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbea453dc280467c12570234243561880e303b772cb64566fea18ba466df4325
title: Learn About Posts and Actions in the Social Intelligence Module
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mc_sim_posts_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mc_sim_posts_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01cf44e9a5479412018ad81c6be5a91271d69879e2a58455465e35c07f3292e
description: In the Social Intelligence Module (SIM), you can engage each post that appears in several ways. Engage the posts in the top posts view and the application tab page's post feed view. For example, you can expand the size of the post, create a task from the post, or share it on Chatter, among other actions.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Learn About Posts and Actions in the Social Intelligence Module

In the Social Intelligence Module (SIM), you can engage each post that appears in several ways. Engage the posts in the top posts view and the application tab page's post feed view. For example, you can expand the size of the post, create a task from the post, or share it on Chatter, among other actions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Salesforce is retiring the Social Studio family of products on November 18, 2024. Customers won’t have access to Social Studio after the retirement date. Customers may continue to use Social Studio for the duration of their current contract or until November 18, 2024, whichever comes first. To learn more, see [Social Studio Retirement](https://help.salesforce.com/s/articleView?id=000392005&type=1&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.310023310023308%">
          <col style="width:26.10722610722611%">
          <col style="width:50.58275058275058%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d128705e56">Icon</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d128705e59">Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d128705e62">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_expand_post_icon.png" alt="Expand Post Icon"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Expand the post</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">Show a larger view of the post. With the larger view, you see related media in higher
              detail. With a Twitter post, you can see biographical information about the author. In the
              larger view, you can still before other social actions.</td>

          </tr>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_create_task_icon.png" alt="Create a Task Icon"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Create a task</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">Create a task from this post.</td>

          </tr>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_share_on_chatter_icon.png" alt="Share on Chatter icon"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Share on Chatter</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">Start a Chatter post linking to this social data. Currently, you can create the
              Chatter post on your own personal feed.</td>

          </tr>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_create_a_lead_icon.png" alt="Create a Lead icon"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Create a lead</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">Create a lead from this post.</td>

          </tr>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_create_contact_icon.png" alt="Create a Contact icon"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Create a contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">Create a contact from this post.</td>

          </tr>
          <tr class="">
            <td data-label="Icon" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d128705e56 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/mc_social_intelligence_module/mc_sim_hide_post_icon.png" alt="Hide Post"></span>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e59 ">Hide post</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d128705e62 ">
              <p>Sometimes low-quality content appears in your post views. SIM can filter out
                low-quality content, but some posts get through. When you find a post that is low quality or
                something that you want to hide, use the hide post button. When hidden, the post collapses.
                It still shows an entry in the feed. If you hid the post by mistake, click the restore
                link.</p>
              <p style="margin-bottom:0;">Posts are hidden wherever the posts would otherwise appear and can affect the views
                of other users. Only use the hide button for truly low-quality posts.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Social Actions on Posts in the Social Intelligence Module](https://help.salesforce.com/s/articleView?id=sales.mc_sim_social_actions_on_posts.htm&release=264.0.0&type=5)**  
    After you register a Twitter account in Social Intelligence Module (SIM), you can do more with your Twitter posts. New social actions include following or unfollowing a Twitter author, liking a tweet, or replying to a tweet.
- **[Change Language Settings in the Social Intelligence Module](https://help.salesforce.com/s/articleView?id=sales.mc_sim_change_language_settings.htm&release=264.0.0&type=5)**  
    You can change the languages in the Social Intelligence Module (SIM) and customize it to derive category keywords in English, French, German, Italian, and Spanish. Any post that isn't classified in one of the supported languages, is categorized as Unknown. You can change the languages SIM supports.