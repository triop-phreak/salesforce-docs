---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbe6a2f347628b9107736ab9884479ce25f064dc37687a3d8d9db05a20477520
title: Understand Your Resolution Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_your_resolution_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_your_resolution_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae0a296546a732a03144a815095eda7aebb298d580ca740933d43f39bab99e6e
description: When you enable output resolution in your pricing element, you’ll see a new Resolution Variables section that will consume the details of the resolution strategy you’ve created. The variables in the Resolution Variables section must be mapped to accurate context tags.
products:
  - Revenue Cloud
release: "264"
---
# Understand Your Resolution Variables

When you enable output resolution in your pricing element, you’ll see a new Resolution Variables section that will consume the details of the resolution strategy you’ve created. The variables in the Resolution Variables section must be mapped to accurate context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230812e83">elements</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230812e86">resolution variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d230812e89">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e83 ">
              <p>List Price</p>
              <p>Price Tracking</p>
              <p style="margin-bottom:0;">Price Adjustment Matrix</p>
            </td>

            <td data-label="resolution variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e86 ">Resolution Strategy</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e89 ">Specifies the pricing resolution strategy you’ve previously defined and saved as a
              procedure output resolution record. If you've not created a resolution strategy, see <a href="https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_procedure_output_resolution_record.htm&amp;language=en_US" target="_blank">Configure Pricing Resolution Strategies</a>.</td>

          </tr>
          <tr class="">
            <td data-label="elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e83 ">
              <p>List Price</p>
              <p>Price Tracking</p>
              <p style="margin-bottom:0;">Price Adjustment Matrix</p>
            </td>

            <td data-label="resolution variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e86 ">Use As List</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e89 ">
              <p>Specifies the input variable that the pricing engine uses to determine the resolution for
                identifying the best price. </p>
              <p style="margin-bottom:0;">For example, if your input variable is a price book, the pricing engine finds the
                relevant value in the decision table and calculates the best price from the list of
                available price books. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e83 ">
              <p>List Price</p>
              <p style="margin-bottom:0;">Price Tracking</p>
            </td>

            <td data-label="resolution variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e86 ">Candidate Priority</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e89 ">If there is a tie in the available list of prices, then you can assign a priority to
              determine which one is selected.</td>

          </tr>
          <tr class="">
            <td data-label="elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e83 ">
              <p>List Price</p>
              <p style="margin-bottom:0;">Price Tracking</p>
            </td>

            <td data-label="resolution variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e86 ">Final Price Sequence</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d230812e89 ">The final tiebreaker for determining a line item's price when a priority-based
              resolution strategy results in a tie. The Final Price Sequence typically selects the lowest
              price. </td>

          </tr>
        </tbody>
      </table>

You can also use the Write Back section to store the final result of the output resolution process directly into a tag.