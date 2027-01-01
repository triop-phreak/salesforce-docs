---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b984eac9a8290d5f07a8b3a0e0607abd601b6dc3a5b777f33d76ba2638093a
title: Create and Link to Anchors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_create_anchors.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_create_anchors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908a92d8a06da90006dea52900ccfe57661d20b65cc4ac097138df065c5f3237
description: You can create anchors within rich text fields so that you can link from one place in an article to another. First create the anchor, then select the anchor with the link tool.
products:
  - Service Cloud
release: "264"
---
# Create and Link to Anchors

You can create anchors within rich text fields so that you can link from one place in an article to another. First create the anchor, then select the anchor with the link tool.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194944e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194944e58 ">To edit articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194944e58 ">
              <p>Allow View Knowledge AND View Draft Articles</p>
              <p style="margin-bottom:0;">Create and read on
                Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

You have a rich text field in the article layout. Create an anchor, then insert a link to the anchor.

Anchor links work on the Knowledge Record Home Page only. They don’t work on the preview panel.

1. Place your cursor where you want to create the anchor.
2. Click the anchor icon ![Anchor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_anchor_icon.png) and enter a name.
3. Click **Save**.
4. With your cursor where you want to place the link, or with text highlighted, click the link icon ![Link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_link_icon.png).
5. From the Link Type dropdown, choose **Link to anchor in the text**.
6. From the dropdown, choose the anchor you created.
7. Click **Save**.
8. Save your changes.