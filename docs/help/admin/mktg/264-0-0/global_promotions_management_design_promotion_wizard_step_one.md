---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 949b18a21c45c89a402e36737813e62e0171b87f91cea64eaf8fadab6d083951
title: Enter Primary Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9da6ba33d1bb391375f87a688584f6d2bbe1478103706035848be3a494c5647
description: On the first step of the Quick Promotion wizard, marketing managers enter the promotion’s name, duration, code, and business unit.
products:
  - Marketing
release: "264"
---
# Enter Primary Information

On the first step of the Quick Promotion wizard, marketing managers enter the promotion’s name, duration, code, and business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Promotion’s Primary Details

Define the key aspects of the promotion:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.940119760479046%">
          <col style="width:70.05988023952095%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9292e73">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9292e76">Function</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s name and objective</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">Enter the promotion’s internal name and customer-facing display name. Also,
              enter the promotion’s use case and marketing objectives.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s priority</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">Enter the promotion’s priority. If a customer is eligible for multiple
              promotions, the company’s shopping site lists the eligible promotions based on the
              priority number.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s code</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">Enter the unique code to identify the promotion across systems.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s duration</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">Select the start date and end date for the promotion. Customers can apply
              active promotions on their cart only between the promotion’s start and end date. To
              run an evergreen promotion, leave the end date blank.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s business unit</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">
              <p>Select the Marketing Cloud business unit that the promotion belongs to. After
                you design the promotion’s launch email and activate the promotion, a journey is
                automatically created in the selected business unit.</p>
              <p style="margin-bottom:0;">If you don’t select a
                business unit, you can’t design the promotion’s launch email in the Quick
                Promotion wizard. If you can’t find the business unit that the promotion belongs
                to, request your Salesforce admin to connect the business unit with Global
                Promotions Management in Setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion’s currency</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">Select the currency for the promotion. All financial values related to the
              promotion use the selected currency. </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e73 ">Promotion's rule library</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d9292e76 ">
              <p>Select the active Global Promotions Management type rule library that contains
                the custom tag mappings for the promotion's context definition.</p>
              <p>Here are a few
                scenarios when you must select a rule library for your promotion:</p>
              <ul>
                <li>If promotion rules that you want to create must use the
                  Build Your Own Promotion template.</li>
                <li>If there are multiple Global Promotions Management type rule libraries active
                  in the org.</li>
              </ul>
              <p>The rule library that you select decides that context tags that are
                available for you to create promotion eligibility criteria and promotion rule
                eligibility criteria. If you aren't sure about which rule library to use for your
                promotion, check with your Salesforce admin.</p>
              <p style="margin-bottom:0;">If you don't select a rule
                library, you can still go ahead and create promotion rules using templates such as
                Buy X, Get Discount + Rewards and Spend X, Get Unit Price Discount on Y +
                Rewards.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Promotion’s Additional Fields

Apart from deciding the promotion’s primary attributes, define other promotion attributes that are key to your promotion’s strategy, such as the promotion’s branding image. The additional fields list also includes custom fields that the admin adds in Salesforce.

## What Happens After Moving to the Next Step?

After you enter the primary information about the promotion and go to the next steps, a Promotion record is created in the org.