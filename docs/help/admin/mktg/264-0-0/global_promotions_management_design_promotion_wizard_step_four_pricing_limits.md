---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03a313c2711061d084ed767064fa992b10bb0c7c6a62ec6cfba734289115f433
title: Pricing Promotion Template Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_pricing_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_pricing_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d431e9123082f08819597347335cb08f6f202827b08cbf8aac32987b9555d3
description: Review the limits that you come across when using pricing promotion templates for creating the rules of your promotions.
products:
  - Marketing
release: "264"
---
# Pricing Promotion Template Limits

Review the limits that you come across when using pricing promotion templates for creating the rules of your promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22625e67">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22625e70">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e67 ">A promotion rule is eligible for a large set of products and categories</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e70 ">
              <p>In the What Customers Do section of pricing promotion templates other than the
                custom promotion template:</p>
              <ul>
                <li>Select up to 20 products or categories in each condition</li>

                <li>Add up to 5 conditions</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e67 ">A promotion rule has multiple eligibility criteria</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e70 ">
              <p>In the What Customers Get section of promotion rules that are created by using
                the Build Your Own Promotion template, add up to 7 eligibility criteria and each
                criteria consists of up to 5 conditions. </p>
              <p style="margin-bottom:0;">The aggregate condition is calculated as
                two criteria. If you use the aggregate condition in your rule, then you can add up
                to 5 criteria.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e67 ">A promotion rule offers multiple rewards to customers</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e70 ">In the What Customers Get section of promotion rules, you can add up to 10 rewards for
              each promotion rule.</td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e67 ">A promotion rule offers different rewards to different customer groups</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d22625e70 ">In the What Customers Get section of promotion rules, you can offer rewards to
              different customer groups. Though, the customer group selected in the Define
              Promotion Eligibility step of the Quick Promotion guided flow are eligible for the
              promotion's rewards.</td>

          </tr>
        </tbody>
      </table>