---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f22a7f6f1256113b798941c19cc97c2c94132133309b1a4a361f7529b798682e
title: Modify Configurator Flows to Show Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_modify_configurator_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_modify_configurator_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceaa87343c628f33a8525ef717f9a8aee7a47864ba60214a8c273b11cb15312d
description: Flows control the ability to see and apply eligible promotions. Modify each configurator flow that you use.
products:
  - Revenue Cloud
release: "264"
---
# Modify Configurator Flows to Show Promotions in Revenue Cloud

Flows control the ability to see and apply eligible promotions. Modify each configurator flow that you use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209999e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209999e86 ">To modify product configurator flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209999e86 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Flows**.
2. Open a product configurator flow.
    
    The default is Default Product Configurator Flow. See [Explore the Product Configurator Flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_explore_the_product_configurator_flow.htm&type=5&language=en_US).
3. Modify each element that contains the Product Configurator Product Header component.
    1. Click the element.
        
        In the default flow, click **S01\_ProductConfiguratorUI**.
    2. Click the **Product Configurator Product Header** component.
        
        In the default flow, the component label is S01\_Header.
    3. For Eligible Promotions, specify the eligible promotions value.
        
        In the default flow, the value is {!S01\_DataManager.eligiblePromotions}.
4. Modify each element that contains the Product Configurator Summary component.
    1. Click the element.
        
        In the default flow, click **S01\_ProductConfiguratorUI**.
    2. Click the **Product Configurator Summary** component.
        
        In the default flow, the component label is S01\_Summary.
    3. For Eligible Promotions, specify the eligible promotions value.
        
        In the default flow, the value is {!S01\_DataManager.eligiblePromotions}.
5. Save your changes.