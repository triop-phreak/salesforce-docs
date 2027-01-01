---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7b0f780e8cd2eb042526b5aceb0a4fda13c63b8bc3a4467ed3d994381f072f6
title: Set Up Images for Content Marketplaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_setup_content_marketplace_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_content_marketplace_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eed9ac6f74b2acebe8b35ed77a7f721a5c61cc9f9dc699c568240850b0b1609b
description: Add images to content marketplace tiles to help business users visually identify assets. An image can be added to individual campaign or quick send message records. If no image is added, marketplaces with images enabled display a default image. To allow users to add images for content marketplaces, follow these instructions.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Images for Content Marketplaces

Add images to content marketplace tiles to help business users visually identify assets. An image can be added to individual campaign or quick send message records. If no image is added, marketplaces with images enabled display a default image. To allow users to add images for content marketplaces, follow these instructions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12975e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12975e38 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12975e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to Setup.
2. In Salesforce Setup, type Lightning App Builder in the Quick Find box, and click **Lightning App Builder**.
3. Edit the Campaign or Quick Send message record page layout used for Distributed Marketing users.
4. Drag the MCDM Image Upload component onto the page layout.
5. Click Save.
6. Activate the page.
7. On a Campaign or Quick Send message record, upload an image.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip The image height is locked to 130 px high and scales accordingly.

If unable to view images after following these steps, ensure that images are enabled within the Content Marketplace settings in Lightning App Builder.