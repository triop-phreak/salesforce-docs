---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86c44a6e6d60da2ee5603f06f88852b12d0119642c83e7d273fbfcd588e78533
title: Set Up Parallel Pricing Element Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_execute_pricing_elements_in_parallel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_execute_pricing_elements_in_parallel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2679d4e345e1025b944161444a5099517bc6fc476e3b7e7645c7feee195a117
description: Run multiple pricing procedures concurrently or use parallel processing within a single pricing procedure to ensure faster and more efficient pricing, especially in complex scenarios.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Parallel Pricing Element Execution

Run multiple pricing procedures concurrently or use parallel processing within a single pricing procedure to ensure faster and more efficient pricing, especially in complex scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205443e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205443e79 ">To run pricing elements in parallel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205443e79 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

When enabled, all active pricing procedures invoked from Headless or Pricing APIs will undergo parallel execution, meaning independent elements will be processed simultaneously.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Map Line Item element doesn't support parallel execution. To use the Map Line Item element in your pricing procedure, disable parallel execution.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. Turn on Parallel Execution.
    
    When Parallel Execution is turned on:
    
    - The sequence tag value in the waterfall changes, but the order of the execution remains the same.
    - The elements run in parallel when there are no dependencies, such as when the output of one element is not the input of another.
    - The list filters run sequentially, but the elements within the list filters run in parallel.