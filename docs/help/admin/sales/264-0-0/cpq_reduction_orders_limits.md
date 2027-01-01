---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a792cadc1c6c0508ba39a698a201a53eda06890e8a8e6aa65270e93e5606a47e
title: Salesforce CPQ Reduction Orders Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/cpq_reduction_orders_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.cpq_reduction_orders_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ac420075829bdaaaa858676d9d19ff2128ee61b49b75d883103077414edd08
description: When you work with reduction orders in Salesforce CPQ, some limitations apply. We recommend using Salesforce CPQ amendments instead.
products:
  - Sales Cloud
release: "264"
---
# Salesforce CPQ Reduction Orders Limitations

When you work with reduction orders in Salesforce CPQ, some limitations apply. We recommend using Salesforce CPQ amendments instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            <p style="margin-bottom:0;">
              Reduction
              orders are available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41282e81">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">To edit an order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">Edit on orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">To edit an activated order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">Edit Activated Orders</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">To delete an order or reduction order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41282e81 ">Delete on orders</td>

        </tr>
      </tbody>
    </table>

Salesforce Billing doesn’t support reduction orders. Specifically, reduction orders in Salesforce CPQ can’t be used to do the following.

- Include percent of total lines when you reduce a covered asset
- Include bundle components when you reduce the parent bundle
- Create price schedules
- Consider the price calculation status when you activate an order
- Create a contract, subscription, or asset