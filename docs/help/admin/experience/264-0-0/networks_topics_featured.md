---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02f0076a6f891adcdf9a99549af5242a7f39229087422907dc2d38ee0094cc86
title: Set Up Featured Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_topics_featured.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_topics_featured.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d07fe07eab9d43ebc8996f03e93210c848ce3b11177f61c1b36cc871d5c0c675
description: Featured topics highlight current, popular conversations in your Experience Cloud site. Change them regularly to keep members up-to-date and engaged.
products:
  - Experiences
release: "264"
---
# Set Up Featured Topics

Featured topics highlight current, popular conversations in your Experience Cloud site. Change them regularly to keep members up-to-date and engaged.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19227e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">To access Experience Workspaces or Experience Management page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">
              <p>Manage Experiences </p>
              <p>OR</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is
                a member of the site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">To set up featured topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">Edit Topics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">To create, edit, and delete images for featured topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19227e73 ">Create, Edit, and Delete on the image record</td>

          </tr>
        </tbody>
      </table>

1. In Experience Workspaces, access featured topics by clicking **Content Management** | **Topics** | **Featured Topics**.
2. Enter the first few letters of the topic name in the search box. Select a suggested topic and click **Add**. Use navigational or member-created topics.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)
    
    Tip Using Connect REST API, you can create unique featured topics that are separate from navigational or member-created ones.
3. Hover over a topic name, and click ![Edit topic icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_edit_topics.png). Then click **Upload thumbnail image**, and select an image that represents the featured topic on the site home page.
    
    Thumbnail images are scaled to 385 x 385 pixels. To prevent distortion, create image files with those dimensions.
    
    To ensure guest users can see featured topic images in your site, select Let guest users view asset files and CMS content available to the site in **Administration** | **Preferences** in Experience Workspaces. This selection also allows guest users to see images associated with recognition badges, site branding, and account branding.
4. Repeat steps 3 and 4 to create several featured topics for your site, up to a maximum of 25. Then click **Save**.

To edit featured topics, hover over a topic name.

- To move topics up or down, click the arrows at left.
- To delete topics or change their thumbnail images, click ![Topic settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/communities_edit_topics.png).