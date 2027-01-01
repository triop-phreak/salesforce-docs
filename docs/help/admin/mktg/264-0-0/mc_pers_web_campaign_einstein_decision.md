---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 275e979c88cb1b40fa5b89b6e9dcd431903b5531595a7424756a86bd180ac528
title: Einstein Decisions Web Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_einstein_decision.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_einstein_decision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd237585f8f7c83bd7990cc2408b00a9df6455b6f4ac430224afbe5eb28c47ce
description: You can use the Einstein Decisions machine learning algorithms to create next best offers for your web campaign. Use the built-in global template or a custom template that a developer creates.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Einstein Decisions Web Campaigns

You can use the Einstein Decisions machine learning algorithms to create next best offers for your web campaign. Use the built-in global template or a custom template that a developer creates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

## Prerequisites

Before you create an Einstein Decisions web campaign, you must:

- Enable the Promotions feature and create a promotion. For more information, see [Create a Promotion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_create.htm&release=264.0.0&type=5 "Create a campaign promotion to offer special deals and promote specific products. When creating a promotion, the only required information is the name and the URL of the landing page. For a promotion to return in a campaign, you must have an asset associated with the promotion. Adding eligibility criteria, promotion attributes, and related catalog objects is recommended. A promotion attribute determines which promotions appear in a campaign. Personalization uses related catalog objects to track and measure customer affinities across item types in your catalog.").
- Configure the Einstein Decisions Feature Engineering options.

## Einstein Decisions Web Template

The Einstein Decisions web template available to you can differ in name and configuration options due to modifications by your developer. If you need additional styling or configuration options, ask your template developer about modifying the template.

Select this template to create a machine learning-driven next-best-offer campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:83.33333333333334%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85545e86">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85545e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85545e86 ">Content Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85545e89 ">
              <p>Available content zones appear in this dropdown. </p>
              <p style="margin-bottom:0;">If your developer
                selected a single content zone, there isn’t a content zone dropdown. If
                you need another content zone, ask your developer to modify the template.
                Only promotions with assets mapped to the targeted content zone are
                available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85545e86 ">Optional Fallback Promotion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85545e89 ">
              <p>Select a promotion to display when a user doesn’t qualify for any
                promotions. If you don’t include a fallback promotion and a user doesn’t
                qualify for an offer, the default website experience displays. </p>
              <p style="margin-bottom:0;">The
                default global template returns a single offer decision. If your template
                developer has adjusted the template to return more offer decisions, make
                sure that the number of fallback options matches the number of promotion
                decisions.</p>
            </td>

          </tr>
        </tbody>
      </table>