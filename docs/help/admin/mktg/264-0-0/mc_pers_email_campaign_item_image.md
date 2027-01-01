---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a67fc9b216432aa1ba6fd626ec34757de6e3d32f229fb57c7b1d45cf19cf7171
title: View Stored Item Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_email_campaign_item_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_item_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff17d640896ec46a083d41734ebb20e87c5ee28f2f2d3cafe5eb540496d7f307
description: View images to validate them for each item on the network. Personalization generates all images in your catalog when you publish an open time item template, and refreshes individual images when you update the template’s metadata. However, if an item’s image changes, but the image URL remains the same, Personalization doesn’t automatically update the image it stores.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View Stored Item Images

View images to validate them for each item on the network. Personalization generates all images in your catalog when you publish an open time item template, and refreshes individual images when you update the template’s metadata. However, if an item’s image changes, but the image URL remains the same, Personalization doesn’t automatically update the image it stores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41112e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41112e38 ">To view stored item images:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41112e38 ">A role with View permissions</td>

          </tr>
        </tbody>
      </table>

1. To see which image is on the network for an item, enter the following URL, replacing the capitalized variables with the relevant content: https://cdn.evergage.com/blocks/{ACCOUNT\_ID}/{DATASET\_ID}/{ITEM\_TEMPLATE\_ID}/{ITEM\_ID}.png
2. To find the ID of an item template by selecting **Email > Open Time Item Templates**, click the three vertical dots of a column header, and select the **ID** option.