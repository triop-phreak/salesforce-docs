---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1489953a3e997805482819798b28c7f125d8d6c2dab40568ffd16bc4ef846f7
title: Turn on Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_turn_on_gpm_and_pcm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_turn_on_gpm_and_pcm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9964cf165e8a3816f2b97c4c1cb8666e78faf2de09656e4d3b3b9fa5406d2558
description: Turn on Global Promotions Management to automate the process of applying promotions to eligible customers. To ensure bundle-based promotions are eligible for promotions, you must also turn on Product Catalog Management under this preference.
products:
  - Revenue Cloud
release: "264"
---
# Turn on Global Promotions Management

Turn on Global Promotions Management to automate the process of applying promotions to eligible customers. To ensure bundle-based promotions are eligible for promotions, you must also turn on Product Catalog Management under this preference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115498e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115498e81 ">To turn on promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115498e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Global Promotions Management Settings**.
2. Turn on Global Promotions Management.
3. Turn on Product Catalog Management.
    
    Bundle-based promotions don't configure at design time unless Product Catalog Management is also turned on.