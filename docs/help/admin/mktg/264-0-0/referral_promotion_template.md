---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 088d3a5685969133be89f8a05e2c3c75fa87bbdcb318cd04c3acaeec5aa535ab
title: Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc280d4661d21fb2200b58dd084a3a9fbcd230289beb8b2be923e0ea2c2d2e7
description: Promotion templates determine the configuration of promotions. In a promotion template, decide stage names, the stages at which advocates and their referred friends are rewarded, and the activities that rewards are provided for. Each promotion is based on a promotion template. The promotion template decides the promotion's stage names, the activities for which the promotion rewards advocates and their referred friends, and the promotion's email content. Before you create a promotion, decide if you want to use an existing promotion template or create a unique template for your promotion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Promotion Template

Promotion templates determine the configuration of promotions. In a promotion template, decide stage names, the stages at which advocates and their referred friends are rewarded, and the activities that rewards are provided for. Each promotion is based on a promotion template. The promotion template decides the promotion's stage names, the activities for which the promotion rewards advocates and their referred friends, and the promotion's email content. Before you create a promotion, decide if you want to use an existing promotion template or create a unique template for your promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Default Promotion Template

Referral Marketing provides a promotion template by default: Refer a Friend. This template isn't available for marketing managers to view or customize. Here's how the Refer a Friend promotion template is configured:

 
| Stage Name | What Happens At This Stage |
| --- | --- |
| Promotion Launched | Advocates are invited to join the promotion. |
| Advocate Joins Promotion | Advocates join the promotion. |
| Advocate Refers Friend | Advocates refer their friends. |
| Friend Signs Up | Referred friends sign up and are rewarded for signing up. |
| Friend Completes First Purchase | Friends complete their first purchase and the advocate who referred the friends is rewarded. |

Promotions that use the Refer a Friend template reward both advocates and their referred friends. Friends are rewarded when they sign up and advocates are rewarded when their referred friends complete their first purchase.

## Custom Promotion Templates

From the Promotion Templates related list on a referral program, you can view the promotion templates that team members have already created. If none of the promotion templates work for your promotion, you can go ahead and create a promotion template. After you create a promotion template, other marketing managers and you can reuse the template to create similar promotions.

Here are a few advantages of creating a promotion template.

- Change the stage names as per the needs of your promotion.
- Choose whether you want to reward both advocates and their friends, either, or none of them.
- Select the activity that advocates and their referred friends get rewards for.
- Add extended rewards for advocates and referrals.

You can reward both advocates and their referred friends at the same stage but can't reward them for the same activity. Also, you can reward advocates and their friends only one time each in the promotion's journey.

![Stages of a referral promotion template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25318e185">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25318e188">Stage Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25318e191">What You Can Customize</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25318e185 ">1</td>

            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e188 ">Promotion Launched</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25318e191 ">These stages are locked.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e188 ">Advocate Joins Promotion</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d25318e185 ">2</td>

            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e188 ">Advocate Refers Friend</td>

            <td data-label="What You Can Customize" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d25318e191 ">You can update the stage names and decide the stages at which
              advocates and their referred friends are rewarded, and the activities for which
              they’re rewarded.</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e188 ">Friend Signs Up</td>

          </tr>
          <tr class="">
            <td data-label="Stage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d25318e188 ">Friend Completes First Purchase</td>

          </tr>
        </tbody>
      </table>

 
| Callout | Action |
| --- | --- |
| 3 | Edit the names of the third, fourth, and fifth stages. |
| 4 | Decide the stage at which advocates and their referred friends are rewarded. |

Extended rewards offer a variety of incentives, such as cashbacks, gift cards, and commission payouts designed to appeal to your target audience. Before you include extended rewards as a referral reward in a promotion, you must select extended reward along with the activity and reward type in the custom template you create for the promotion.

![Adding extended reward as a reward in a promotion template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template_extended_reward.png)

 
| Callout | Action |
| --- | --- |
| 1 | Select the activity for which a referral reward is offered. |
| 2 | Decide whether you want to offer an extended reward for the selected activity. |
| 3 | Select the extended reward type you would like to offer as the reward. |

Here's how the last three stages are designed in most referral promotions:

- Third stage—Advocates refer their friends.
- Fourth stage—Referred friends engage with the brand for the first time.
    
    Based on your brand and your industry's requirements, the way in which referred friends engage with your brand can differ. In the financial services industry, referred friends engage with the brand for the first time when they open a bank account. In travel and hospitality, referred friends engage with the brand for the first time when they book a stay.
- Fifth stage—Referred friends complete an activity that closes the promotion's journey.
    
    In the financial services industry, the journey can close when the referred friends complete their first bank account transaction. In travel and hospitality, the journey can close when the referred friends check out after their first stay.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Name the stages in line with the activity that you want the advocates or their friends to complete during the stage. For example, name the stage Friend Opens Bank Account if you want friends to open a bank account on the fourth stage.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here are examples of promotion templates at a financial institution:

![Example of a promotion template at a financial institute.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template_example_one.png)

![Example of a promotion template at a financial institute..](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template_example_four.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here's an example of a promotion template at a car dealership:

![Example of a promotion template at a car dealership.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template_example_two.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here's an example of a promotion template at a hotel chain:

![Example of a promotion template at a hotel chain.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_promotion_template_example_three.png)