---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb417bd6a0e51f85f319c27f032264db2d7c2450c1ba06f668edd95ad0d8a27e
title: Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_promotion_prereq_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_promotion_prereq_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0131c8ae8cd9117dff7e0cfcbc0683f4429b3972cb2c7482c6bc2e788c940d70
description: Promotion templates determine promotion configuration. Use promotion templates to define stage names, the stages at which advocates and their referred parties are rewarded, and the activities that trigger rewards. Every promotion uses a promotion template. Before creating a promotion, decide whether to use an existing template or create a unique one.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Promotion Template

Promotion templates determine promotion configuration. Use promotion templates to define stage names, the stages at which advocates and their referred parties are rewarded, and the activities that trigger rewards. Every promotion uses a promotion template. Before creating a promotion, decide whether to use an existing template or create a unique one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Default Promotion Template

B2B Referral Management provides a promotion template by default: Refer a Lead. This template isn't available for channel managers to view or customize. Here's how the Refer a Lead promotion template is configured:

 
| Stage Name | What Happens At This Stage |
| --- | --- |
| Promotion Launched | Advocates are invited to join the promotion. |
| Advocate Joins Promotion | Advocates join the promotion. |
| Advocate Submits Referral | Advocates refer a business. |
| Referral Qualifies | The referral qualifies as a potential business customer. |
| Referral Closure/Converts | The referral completes the eligible activity or converts to an opportunity and both the advocate and referred party are rewarded. |

Promotions that use the Refer a Lead template reward both advocates and their referred party. Advocates and referred parties are rewarded when the opportunity is closed or won.

## Custom Promotion Templates

From the Promotion Templates related list on a referral program, you can view the promotion templates already created. If none of the promotion templates work for your promotion, you can go ahead and create a promotion template. After you create a promotion template, other channel managers and you can reuse the template to create similar promotions.

Here are a few advantages of creating a promotion template:

- Change the stage names as per the needs of your promotion.
- Choose whether you want to reward both advocates and their referred parties, either, or none of them.
- Select the activity that advocates and their referred parties get rewards for.
- Add extended rewards such as payout commission for advocates and referrals.

You can reward advocates and their referred party only one time each in the promotion's journey.

![Stages of a referral promotion template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/b2b_referral_promotion_template.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6658e203">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6658e206">Stage Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6658e209">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6658e203 ">1</td>

            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e206 ">Promotion Launched</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6658e209 ">These stages are locked.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e206 ">Advocate Joins Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d6658e203 ">2</td>

            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e206 ">Advocate Submits Referral</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d6658e209 ">You can update the stage names and decide the stages at which
              advocates and their referred parties are rewarded, and the activities for which
              they’re rewarded.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e206 ">Referral Qualifies</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6658e206 ">Referral Closure/Converts</td>

          </tr>
        </tbody>
      </table>

 
| Callout | Action |
| --- | --- |
| 3 | Edit the names of the third, fourth, and fifth stages. |
| 4 | Decide the stage at which advocates and their referred party are rewarded. |

Here's how the last three stages are designed in most referral promotions:

- Third stage—Advocates refer a business and a lead account is created for the referred party.
- Fourth stage—Referred party qualifies as a potential business customer.
- Fifth stage— The opportunity is closed or won.
    
    The specific ways referred parties engage with your company will differ based on your industry and brand requirements. In software industry, the journey can close when the referred party signs a service agreement, completes their initial onboarding, or makes their first subscription payment.

Every promotion template consists of five stages and you can add a sixth stage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Name the stages in line with the activity that you want the advocates or their referred party to complete during the stage. For example, name the stage Initial Onboarding Complete if you want the referred party to complete the onboarding on the fifth stage.