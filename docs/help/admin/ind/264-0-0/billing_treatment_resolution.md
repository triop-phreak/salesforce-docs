---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854ccae994e3af51b922aa9c58c9e5dba865377f7b8bddc48be38f3bb71d52c2
title: Understand Billing Treatment Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_treatment_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_treatment_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef0911f9fcb1967029f0a02af9e54a2a3ace163681a384e78cb3abd3bd9b2a57
description: The billing treatment field of an order product determines how it is billed. If the billing treatment is missing on the order product, an attempt is made to resolve the issue and assign an active billing treatment during the resolution.
products:
  - Revenue Cloud
release: "264"
---
# Understand Billing Treatment Resolution

The billing treatment field of an order product determines how it is billed. If the billing treatment is missing on the order product, an attempt is made to resolve the issue and assign an active billing treatment during the resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Scenarios for Billing Treatment Selection

The billing policy for a product determines the billing treatment if it isn't explicitly defined for an order product. The billing admin defines billing treatments and a default billing treatment for a billing policy. The billing treatment is then assigned to the order product at runtime based on these scenarios.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Billing Treatment Selection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Scenario</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Behavior</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Default</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">An active default billing treatment is available for the billing
              policy.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Assigns the default billing treatment of the billing policy to the order
              product.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Manual</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">An active default billing treatment is available for the billing
              policy.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Assigns the default billing treatment of the billing policy to the order
              product.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;">Legal Entity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A legal entity is specified for the order product.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The order product’s legal entity is compared with the billing treatments in the
              billing policy. If a match exists, that billing treatment is assigned. Otherwise,
              the default billing treatment from the billing policy is used. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">No legal entity is specified for the order product.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The default legal entity of the Salesforce org is compared with the billing
              treatments in the billing policy. If a match exists, that billing treatment is
              assigned. Otherwise, the default billing treatment from the billing policy is used.
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

A default billing treatment is required when creating a billing policy. If a product doesn't have an associated billing policy, [the default billing treatment defined for your Salesforce org](https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&release=264.0.0&type=5 "If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.") is assigned. If no default billing treatment is defined for your Salesforce org, the billing calculation fails.

Only active billing policies and treatments are considered. If none exists, the billing calculation fails.