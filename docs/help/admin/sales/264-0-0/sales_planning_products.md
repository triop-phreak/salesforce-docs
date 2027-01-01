---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb5d5f3802a31a53eaca844af53083502378fa50fbfd892a67bc03fabe6d1d0f
title: Set Up Product Hierarchy and Product Seasonality in Sales Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49155aec325ea1e7c8d7e6371cda2b77fee47f3e97cb09d431b2c0fa500c5a67
description: An effective sales plan depends on aligning your company’s important products with your seller strategy. In Sales Planning, set up a product hierarchy and specify seasonality for the products that your team sells. Seasonality represents the emphasis placed on a particular product during a certain time of year. For example, seasonality can increase in the last fiscal quarter. A product hierarchy also helps with Quota Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up Product Hierarchy and Product Seasonality in Sales Planning

An effective sales plan depends on aligning your company’s important products with your seller strategy. In Sales Planning, set up a product hierarchy and specify seasonality for the products that your team sells. Seasonality represents the emphasis placed on a particular product during a certain time of year. For example, seasonality can increase in the last fiscal quarter. A product hierarchy also helps with Quota Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54825e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54825e73 ">To create products in sales plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54825e73 ">
              <p>One of these:</p>
              <ul>
                <li>Sales Planning Admin permission set</li>

                <li>Sales Planning Ops Analyst permission set (if you’re added to a plan from the Plan Details page)</li>

              </ul>
              <p>AND</p>
              <p>One of these:</p>
              <ul>
                <li>Query for Datapipelines User for Sales Planning permission set</li>

                <li>CRM Analytics Plus User permission set</li>

                <li>CRM Analytics Growth User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the details page of a sales plan, scroll to the Manage Your Sales Plan card and click **Add** next to the Products item.
    
    ![The Manage Your Sales Plan card on the sales plan details page, showing the option to add products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/sales_planning_plans_create_products.png)
    
    If someone set up products previously, click the gear icon ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/resources-global/_corporate/images/gear.png) for the Products item.
2. In the Product Setup window, add products to your product hierarchy.
    1. In the Child Products section, enter the name of a product or category and press Return (macOS) or Enter (Windows).
    2. To delete a product or category, click the trash icon next to its name.
3. In the Product Setup window, specify seasonality percentages for the product hierarchy.
    
    1. Select a node in the product hierarchy, click the three dots in the Seasonality section, and click **Edit**.
    2. Enter values that add up to 100% and apply your changes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)
    
    Tip By default, child products inherit the seasonality values of its parent product. To override a child product’s inherited seasonality, edit the child product’s values. To apply the same seasonality values to all products in your hierarchy, edit the values of the All Products node.
4. To save your changes, make sure that you see a green checkmark in the lower left corner, and close the Product Setup window.

#### See Also

- [Create a Quota Plan](https://help.salesforce.com/s/articleView?id=sales.quota_planning_create.htm&release=264.0.0&type=5 "Determine targets that motivate sellers and achieve business objectives within the quota plans you create in Sales Planning. Allocate quota targets across your segments and products and add optional buffer values. Add insight to your quota plans by adding historical role and calculated data.")