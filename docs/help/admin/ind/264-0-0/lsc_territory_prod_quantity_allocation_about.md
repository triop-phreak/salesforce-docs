---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c80d4ad02c1473b3c3fb1655445754eca55e629e6cfe61628341831dc1078f2a
title: When to Use Territory Product Quantity Allocations and Sample Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_prod_quantity_allocation_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_prod_quantity_allocation_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ffe012fe9b935116f3e5dd36df5a51c2824571bac467440b99a1610630f9bdb
description: Both territory product quantity allocations and sample limits can help you manage sample product distribution to healthcare professionals (HCPs). Understand the difference between these options and when to use them.
products:
  - Life Sciences
release: "264"
---
# When to Use Territory Product Quantity Allocations and Sample Limits

Both territory product quantity allocations and sample limits can help you manage sample product distribution to healthcare professionals (HCPs). Understand the difference between these options and when to use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Territory product quantity allocations control inventory management and strategic distribution, while sample limits control regulatory compliance and responsible sampling per account. You can configure territory product quantity allocations and sample limits separately. Or, use them together to control the quantity of samples allocated to territories and how many samples sales reps can distribute per account and visit within that territory and period.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59867e71">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59867e74">Overview</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59867e77">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59867e80">Characteristics</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e71 ">Territory Product Quantity Allocations</td>

          <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e74 ">Controls how much of a sample product is allocated to a territory for
            distribution to HCPs.</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e77 ">Helps with inventory management, budgeting, and strategic distribution
            planning.</td>

          <td data-label="Characteristics" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e80 ">
            <ul>
              <li>Set at the territory level.</li>

              <li>Determines the total quantity of a sample product available for that
                territory.</li>

              <li>Used for planning and managing sample stock.</li>

              <li>Managed via Territory Product Quantity Allocations records.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e71 ">Sample Limits</td>

          <td data-label="Overview" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e74 ">Defines the maximum number of samples that can be distributed to a specific
            account within a given time frame or under certain conditions.</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e77 ">Prevents oversampling to ensure regulatory compliance and adhere to legal
            restrictions</td>

          <td data-label="Characteristics" class="slds-cell-wrap" style="vertical-align:top;" headers="d59867e80 ">
            <ul>
              <li>Set at the account level.</li>

              <li>Determines the maximum quantity an account can receive.</li>

              <li>Managed via sample limit templates with defined rules, such as 2 samples per
                visit or 5 samples per period per account.</li>

              <li>Limits can reset periodically.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>