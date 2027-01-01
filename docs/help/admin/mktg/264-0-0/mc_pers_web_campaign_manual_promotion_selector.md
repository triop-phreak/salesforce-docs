---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63a0057de839128e413414c4fbf3b7afe0ec2f6e0d318d5b79b73097fc47c1de
title: Manual Promotion Selector Web Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_manual_promotion_selector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_manual_promotion_selector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cfcc7f2e54a6b8f26b329eec95231652b69f645e57d939fed7e4d6fedbf54a9
description: Create a web campaign using your existing promotions. Use the built-in global template or use a custom template that a developer creates.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Manual Promotion Selector Web Campaigns

Create a web campaign using your existing promotions. Use the built-in global template or use a custom template that a developer creates.

## Prerequisite

Before you create a manual promotion selector web campaign, you must enable the Promotions feature and create a promotion. For more information, see [Create a Promotion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_create.htm&release=264.0.0&type=5 "Create a campaign promotion to offer special deals and promote specific products. When creating a promotion, the only required information is the name and the URL of the landing page. For a promotion to return in a campaign, you must have an asset associated with the promotion. Adding eligibility criteria, promotion attributes, and related catalog objects is recommended. A promotion attribute determines which promotions appear in a campaign. Personalization uses related catalog objects to track and measure customer affinities across item types in your catalog.").

## Manual Promotion Selector Web Template

The manual promotion selector web template uses assets in your promotions. If a promotion asset references an external image URL, you must ensure that the URL doesn’t change. If the URL changes or if you delete the asset, the campaign doesn’t display correctly.

The manual promotion selector web template available to you can differ in name and configuration options due to modifications by your developer. If you need additional styling or configuration options, ask your template developer about modifying the template.

**Manual Promotion Selector**—Select this template to create a web campaign using your existing promotions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:83.33333333333334%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86370e68">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86370e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e68 ">
              <strong class="uicontrol">Content Zone</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e71 ">
              <p>Available content zones appear in this dropdown. </p>
              <p style="margin-bottom:0;">If your developer
                selected a single content zone, there isn’t a content zone dropdown.
                If you need another content zone, ask your developer to modify the
                template. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e68 ">
              <strong class="uicontrol">Promotion Selector</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e71 ">Search for the promotion you want to display in the content zone by
              typing the name of the promotion and then selecting it from the list that
              appears. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e68 ">
              <strong class="uicontrol">Asset Selector</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86370e71 ">Select the promotion’s asset you want to display in the content
              zone.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note

When using the Manual Promotion Selector, promotion eligibility rules are ignored. The selected promotion is displayed regardless of user attributes specified on that promotion or eligibility criteria, meaning a broader range of users may see the promotion.

If you'd like to enforce eligibility rules, consider applying the same campaign or experience rules that align with your intended audience restrictions.