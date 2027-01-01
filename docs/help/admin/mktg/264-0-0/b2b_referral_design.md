---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f37b3b8936d267b2b60220e60a578a5cef9af32f96c111ed5eef23eebde868d
title: Design a Referral Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd5d823ce300bfdc28a76d4301b9f55c1c6268d699bda4b49bc3f26daaf035e3
description: Channel managers can use a guided flow to design and launch a referral program and its promotions by completing a few simple steps.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Design a Referral Program

Channel managers can use a guided flow to design and launch a referral program and its promotions by completing a few simple steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

Here are the steps to design a referral program.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27726e91">SEQUENCE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27726e94">TASK</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="SEQUENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e91 ">1</td>

          <td data-label="TASK" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e94 "><a href="https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_create_referral_program.htm&amp;language=en_US" target="_blank">Create a referral program</a></td>

        </tr>
        <tr class="">
          <td data-label="SEQUENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e91 ">2</td>

          <td data-label="TASK" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e94 "><a href="https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_add_rewards.htm&amp;language=en_US" target="_blank">Add rewards for your referral
              promotion</a></td>

        </tr>
        <tr class="">
          <td data-label="SEQUENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e91 ">3</td>

          <td data-label="TASK" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e94 "><a href="https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_add_advocate.htm&amp;language=en_US" target="_blank">Add advocates for your referral
              program</a></td>

        </tr>
        <tr class="">
          <td data-label="SEQUENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e91 ">4</td>

          <td data-label="TASK" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e94 "><a href="https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_promotion_prereq_template.htm&amp;release=264.0.0&amp;type=5" title="Promotion templates determine promotion configuration. Use promotion templates to define stage names, the stages at which advocates and their referred parties are rewarded, and the activities that trigger rewards. Every promotion uses a promotion template. Before creating a promotion, decide whether to use an existing template or create a unique one.">Create
              promotion templates</a></td>

        </tr>
        <tr class="">
          <td data-label="SEQUENCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e91 ">5</td>

          <td data-label="TASK" class="slds-cell-wrap" style="vertical-align:top;" headers="d27726e94 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_create_promotion.htm&amp;language=en_US" target="_blank">Create a promotion</a></p>
            <ul>
              <li>Complete the prerequisites for creating a promotion</li>

              <li>Design a promotion</li>

              <li>Activate the promotion</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Marketing manager workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/referral_marketing_manager_workflow.png)

## How Referral Programs and Promotions Work Together

Brands run referral programs to encourage their partners and existing business customers to refer new businesses. The timing of these programs can change depending on who they want to reach and when they plan to contact advocates.

A referral program can include many different promotions, each designed for specific purposes. Companies can set up promotions that run all the time (evergreen) or for a set period (time-bound). These promotions can target specific partner groups or all of them.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Cloud Kicks wants to run an evergreen promotion, offering a $1000 discount for their business partners and their referred parties. They also want to run two time-bound promotions: one during the company's anniversary month and another on December 31 and January 31. The channel manager creates one referral program and adds three promotions to it. The evergreen promotion has a start date but no end date. The company anniversary promotion runs for a month, and the year-end promotion starts on December 31 and ends on January 31.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Example Cloud Kicks wants to run a referral program for their business partners in France and Canada. For France, they want to reward the partners and their referred party with a 10% discount voucher. For Canada, Cloud Kicks wants to provide a 15% discount to the partners and a 10% voucher to the referred parties. In this case, Cloud Kicks can run two promotions, one for each country.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Example Cloud Kicks wants to run a referral program that consists of an evergreen promotion for all its business partners and a time-bound promotion for a specific partner group. For the evergreen promotion, the partner manager selects a start date but doesn't select an end date or a target audience. For the time-bound promotion, the partner manager selects a start date, an end date, and a campaign that consists of the promotion's target audience. Cloud Kicks launches an evergreen referral program for its entire network of channel partners, the evergreen promotion offers a standard 5% commission on all successful referrals.

- **[Create a Referral Program](https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_create_referral_program.htm&release=264.0.0&type=5)**  
    The cornerstone of a referral strategy is the referral program. After setting up a referral program, channel managers can manage and implement all aspects of their referral strategy from the referral program.
- **[Add Rewards](https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_add_rewards.htm&release=264.0.0&type=5)**  
    Incentivize advocates and their referred parties to engage with your brand by adding rewards to your referral program. Channel managers can include rewards like vouchers and payout commissions that resonate with their audience. They can add multiple reward types within a referral program, tailored for both advocates and their referred parties. If a referral program includes several promotions, each can offer its own unique set of rewards to create a personalized experience.
- **[Add Advocates](https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_add_advocate.htm&release=264.0.0&type=5)**  
    Advocates of a referral program are the partners who are willing to refer your brand to another businesses. Channel managers can either add all partners as advocates or add a select set of partners to the referral program. If the number of partners to be added is small, partner managers can add the advocates one by one. Or, they can work with the admin to set up a process that adds all the advocates simultaneously.
- **[Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_promotion_prereq_template.htm&release=264.0.0&type=5)**  
    Promotion templates determine promotion configuration. Use promotion templates to define stage names, the stages at which advocates and their referred parties are rewarded, and the activities that trigger rewards. Every promotion uses a promotion template. Before creating a promotion, decide whether to use an existing template or create a unique one.
- **[Create a Promotion](https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_create_promotion.htm&release=264.0.0&type=5)**  
    Promotions are the primary vehicle that run your referral program. Channel managers can design different types of promotions with varying duration, audience, rewards, and stages.