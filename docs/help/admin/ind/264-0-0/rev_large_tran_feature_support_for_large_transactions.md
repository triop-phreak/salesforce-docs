---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c96313bb842e777c0557e560f6f2fffff0b8839d35307cfe5e48d4d3a3ab9e9
title: Feature Support for Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_feature_support_for_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_feature_support_for_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 750e3b14429672a4e4f26d952fb36689c4247c2159b56f149c8b22ef5dbcdabb
description: This table outlines the features and operations for standard and large transactions. However, large transactions aren't supported for partner and community users.
products:
  - Revenue Cloud
release: "264"
---
# Feature Support for Large Transactions

This table outlines the features and operations for standard and large transactions. However, large transactions aren't supported for partner and community users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Ramp deals aren't supported for large transactions. If your quote uses ramp pricing, use the standard transaction flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111125e85">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111125e88">Standard Transactions (1–1,000 lines)</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111125e91">Large Transactions (1,001–15,000 lines)</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d111125e85 d111125e88 d111125e91 "><strong>Pricing Features and Operations</strong></td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Delta pricing</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Cumulative pricing</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Apex hooks</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Map Line Item for amendments, renewals, and cancellations</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Price Revision</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Price propagation for amendments, renewals, and cancellations</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Derived Pricing</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Promotions</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Price Tracking</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Header adjustments for quotes and orders</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Pricing Procedures</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Decision Explainer</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Custom Apex scripting</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Discovery Settings</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Fetch Pricing Rules</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Map Product</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Asset Discovery</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Parallel execution</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d111125e85 d111125e88 d111125e91 "><strong>Transaction Features and Operations</strong></td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create quotes</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Sync quotes to opportunities</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Import quote line items</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Generate quote documents</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create orders</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create orders from quotes</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create assets from orders</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Supplemental Orders</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Clone quotes and orders</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Amendments</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Renewals</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Cancellations</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Use Asset Viewer to manage assets</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Ramp Deals</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Ramp Groups</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Use advanced filters</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Perform bulk actions</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create groups and nested groups</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Instant pricing</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Price Waterfall</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Calculate taxes</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Add product variants</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d111125e85 d111125e88 d111125e91 "><strong>Billing Features and Operations</strong></td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e85 ">Create billing schedules</td>

          <td data-label="Standard Transactions (1–1,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e88 ">Supported</td>

          <td data-label="Large Transactions (1,001–15,000 lines)" class="slds-cell-wrap" style="vertical-align:top;" headers="d111125e91 ">Not supported</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Usage features aren't supported for Large Transactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Billing schedule creation isn't available for large transactions. The Create Billing Schedules From Billing Transaction action doesn't create billing schedules for a transaction with more than 1,000 quote line items or order items.

#### See Also

- [Considerations for Ramp Deals](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_ramp_deals.htm&language=en_US)