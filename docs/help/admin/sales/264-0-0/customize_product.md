---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 112ffe297ce12bdeedd682acda7b72cc6480220d5e36ced13f37e0060c8886bc
title: Activate and Deactivate Product Prices with Their Products Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c1811aabde944fd71ca8f95b33e2cd6fe6b2ca4c930629a44e03d1e5965c2b5
description: Set up Salesforce so that when you activate or deactivate a product, all related prices for that product are activated or deactivated at the same time.
products:
  - Sales Cloud
release: "264"
---
# Activate and Deactivate Product Prices with Their Products Simultaneously

Set up Salesforce so that when you activate or deactivate a product, all related prices for that product are activated or deactivated at the same time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49024e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49024e75 ">To auto-activate or auto-deactivate product prices:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49024e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Product Settings in the Quick Find box, and then select **Product Settings**.
2. Select **When changing active flag on a product record, automatically update active flag on related prices**.
3. Save your changes.