---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31dd254560e8ddd1dfcceb2be6e6d3bedd131b8240c0f9d4d115a1a4095b1b90
title: Create Pseudo Orders Pool for Basket API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_pseudo_orders_pool_for_basket_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_pseudo_orders_pool_for_basket_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4747bf43e10be3d3bbabcb5284a3533dc13c559f2b581cae0a816f670bbcb223
description: This job creates a number of pseudo orders specified with the CacheAPI.BasketAPIPoolSizeCPQ Configuration Settings Reference custom setting. These orders are used when creating a cart from the basket for cache miss scenarios to improve the cache miss performance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Pseudo Orders Pool for Basket API

This job creates a number of pseudo orders specified with the CacheAPI.BasketAPIPoolSizeCPQ Configuration Settings Reference custom setting. These orders are used when creating a cart from the basket for cache miss scenarios to improve the cache miss performance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244203e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244203e38">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e38 ">
            <p style="margin-bottom:0;">
              <code>EcommAddOrderToPoolBatchJob</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e32 ">
            <p style="margin-bottom:0;">Where to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e38 ">
            <p style="margin-bottom:0;">Cacheable API Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e38 ">
            <p style="margin-bottom:0;">Medium. This job does not affect any cart/basket Digital Commerce API functionality. However, pseudo accounts and orders still appear in listings and reports.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e38 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d244203e38 ">
            <p style="margin-bottom:0;">When you need to improve the performance of&nbsp;the&nbsp;Create Cart API with a cache miss scenario.</p>
          </td>

        </tr>
      </tbody>
    </table>