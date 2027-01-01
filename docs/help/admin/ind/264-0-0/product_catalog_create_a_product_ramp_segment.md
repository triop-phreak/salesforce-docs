---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e7775b249e679a497a653e86c2a78e9b1a2ce06366315f657333ab67f0a97b
title: "Prerequisites: Ramp Deals for Lines"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_product_ramp_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_ramp_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a0a62defb7a13d46e7ed19ad2e0f8513f9da9263765ff3ab3bc4592351f52b6
description: Complete these essential setup steps before configuring your legacy line-item ramp deals.
products:
  - Revenue Cloud
release: "264"
---
# Prerequisites: Ramp Deals for Lines

Complete these essential setup steps before configuring your legacy line-item ramp deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d222027e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222027e77 ">To create a product ramp segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222027e77 ">Manage Product Catalog Management</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Revenue Settings**. Turn on Ramp Deals for Lines in Quotes and Orders.
2. For each product you want to make eligible for ramp deals, create a product ramp segment in Product Catalog Management.
    - You can only use static simple and configurable simple products.
    - Assign a term-defined product selling model to the product first.
    - Segment types are Yearly, Custom, and Free Trial.
    - A product can have only one ramp segment of the same segment type.