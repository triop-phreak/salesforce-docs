---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d96f5341162118ef5a2ca69960167c3e5a4b54e4300abc1c0506119cd6c84b03
title: Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0406b6b9a09a1e9dd44b57ca28c673def69db1ab49c7644a6a331f4b30d9713c
description: Summary is a UI display component that renders the pricing summary section in Product Configurator. The component displays the current product's pricing information, including one-time, monthly, and annual totals, along with a hierarchical breakdown of child products and their prices. Summary has no output properties, and doesn’t listen to or fire any events.
products:
  - Revenue Cloud
release: "264"
---
# Summary

Summary is a UI display component that renders the pricing summary section in Product Configurator. The component displays the current product's pricing information, including one-time, monthly, and annual totals, along with a hierarchical breakdown of child products and their prices. Summary has no output properties, and doesn’t listen to or fire any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Summary Responsibilities

- Display prices, including one-time, monthly, and annual
- Display nested product pricing structure
- Update pricing data based on the user’s current navigation route
- Calculate and display subtotals for product groups
- Handle Asset Renewal Configuration (ARC), also called delta pricing

## Summary API Name

S01\_Summary

## Input Properties

Summary accepts data from these parent and flow component properties, set by users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149169e112"><strong>Property</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149169e116"><strong>Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149169e120"><strong>Required</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149169e124"><strong>Description</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">summary</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">Object</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">Yes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">Summary data from DataManager (merged transaction tree)</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">salesTransactionItems</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">Array</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">Transaction items data</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">navigationRoute</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">Array</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">Current navigation route (breadcrumb path)</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">currencyCode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">Currency code for price display</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">isDesignTime</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">Whether in design or preview mode</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e112 ">layoutMode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e116 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e120 ">No</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d149169e124 ">
              <p style="margin-bottom:0;">Layout mode (standard or compact)</p>
            </td>

          </tr>
        </tbody>
      </table>