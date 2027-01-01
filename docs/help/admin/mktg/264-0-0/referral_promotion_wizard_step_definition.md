---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddebe52fb73a479ce574453d3a4e0dedcca77bce449eb8536fcfa6dd5ba45515
title: Promotion Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_wizard_step_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_step_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb6e864a9d133a878988e67724bc89eac36001f119584f17ed2b12b70b1b2092
description: In the first step of the guided flow, define the key attributes of the promotion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Promotion Definition

In the first step of the guided flow, define the key attributes of the promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Key Promotion Attributes

Define these key attributes of the promotion:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5464e78">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5464e81">Function</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Name</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">The name of the referral promotion that’s used in your customer-facing
              communication.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Description</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">
              <p>Your brand’s internal goals or objectives for the referral
                promotion.</p>
              <p style="margin-bottom:0;">Description is an optional attribute.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Promotion duration</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">
              <p>The start and end dates of the promotion determine how long the promotion runs.
                During the duration of the promotion:</p>
              <ul>
                <li>Advocates can join the referral program and refer their friends</li>
                <li>Friends can sign up and make their first purchase</li>
                <li>Advocates and friends can be rewarded</li>
              </ul>
              <p style="margin-bottom:0;">If you’re creating an evergreen promotion, don’t specify an end
                date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Promotion code</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">
              <p>An advocate’s referral code consists of the promotion code and the advocate’s
                unique code.</p>
              <p>Friends use their advocate’s referral code to sign up. The code is
                also used to uniquely identify the promotion that the referral activities of
                advocates and their referred friends belong to. Since the referral code consists
                of the promotion, it’s easy to identify how promotions are performing.</p>
              <p style="margin-bottom:0;">After
                you enter a promotion code and move to the next step of the guided flow, you can't
                change the code.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Promotion page URL</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">The URL is used to create the unique referral links for the advocates who join
              the promotion. The URL that you specify is suffixed with the advocate’s unique
              referral code. An advocate can view and share their referral link from the Refer A
              Friend widget after they join the promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Referral promotion template</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">
              <p>The promotion template that you want to base your promotion on. The promotion's
                template decides whom the promotion rewards, the stage at which the rewards are
                provided, and the emails that are available for the promotion and the email
                content.</p>
              <p style="margin-bottom:0;">You can use an active template to build your promotion. After you
                select a template and move to the next step of the guided flow, you can't change
                the promotion's template.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e78 ">Business unit</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5464e81 ">
              <p>The Marketing Cloud Engagement business unit where the promotion’s marketing
                journeys and emails are created when the promotion is activated.</p>
              <p>If the admin
                connects Referral Marketing with only one Engagement business unit, it’s
                automatically selected.</p>
              <p style="margin-bottom:0;">If you can’t find the business unit that you want to
                associate with the promotion, ask your admin to connect the business unit with
                Referral Marketing. After the admin sets up the connection, you can associate a
                connected business unit with your promotion.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Promotion's Template](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_template.htm&release=264.0.0&type=5 "Promotion templates determine the configuration of promotions. In a promotion template, decide stage names, the stages at which advocates and their referred friends are rewarded, and the activities that rewards are provided for. Each promotion is based on a promotion template. The promotion template decides the promotion's stage names, the activities for which the promotion rewards advocates and their referred friends, and the promotion's email content. Before you create a promotion, decide if you want to use an existing promotion template or create a unique template for your promotion.")