---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03232e1ebe185ba1a4b3f88b460fce21550c9cbc726083ea88c91a3b84e979a8
title: Configure a Fulfillment Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_scenarios_for_a_fulfillment_step_definition_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_scenarios_for_a_fulfillment_step_definition_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6fa9a2908e3af32f6cd21bc878783d9bc75df6a854e394203d06d38006a80a
description: Use a fulfillment scenario to define when Dynamic Revenue Orchestrator (DRO) adds a fulfillment step definition group to a fulfillment plan after an order is submitted. Fulfillment scenarios help you add common fulfillment steps automatically instead of creating the steps for each order.
products:
  - Revenue Cloud
release: "264"
---
# Configure a Fulfillment Scenario

Use a fulfillment scenario to define when Dynamic Revenue Orchestrator (DRO) adds a fulfillment step definition group to a fulfillment plan after an order is submitted. Fulfillment scenarios help you add common fulfillment steps automatically instead of creating the steps for each order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168351e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168351e69 ">To set conditions for fulfillment step groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168351e69 ">
              <p>Fulfillment Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

Create scenarios for a specific product, a product classification, or an entire order.

- A product-based scenario applies to a specific product.
- A product classification-based scenario applies to products in a selected product classification.
- An order-based scenario applies to the entire order, regardless of its products.

Fulfillment Scenario Types    
| Characteristic | Product-Based Scenario | Product Classification-Based Scenario | Order-Based Scenario |
| --- | --- | --- | --- |
| Configuration | Select a product. | Select a product classification. | Leave Product and Product Classification blank, and set Dependency Scope to Plan. |
| Applies To | An order that contains the selected product. | An order that contains a product in the selected product classification. | The entire order, regardless of its products. |
| Execution Rule Fields | Supports product attributes, order line item fields, and order-level fields. | Supports product attributes, order line item fields, and order-level fields. | Supports only order-level fields. Product-specific and order line item fields aren't available. |
| Changes After Order Submission | Supported. You can modify steps after the order is submitted. | Supported. You can modify steps after the order is submitted. | Not supported. You can't modify steps after the order is submitted. |
| Example Usecases | Specialized handling or delivery for a specific product. | Warehouse processing or other common requirements for a group of products. | Credit checks, approval workflows, and regional requirements for the entire order. |

For example, you have a laptop bundle and fetching the laptop from the warehouse is a common fulfillment step. For this situation, define a fulfillment scenario with the condition that when the laptop bundle is added to an order, DRO adds a step to fetch the laptop from the warehouse.

1. From the App Launcher, find and select **Fulfillment Workspaces**.
2. Select a fulfillment step definition group.
3. In the Details panel, select **Related**.
4. Under Scenarios, click **New**.
5. Name the scenario.
6. Enter the name of the relevant fulfillment step definition group.
7. Select a product or a product classification the scenario applies to.
    
    To apply the scenario to the entire order regardless of the products, leave the Product and Product Classification fields blank and set the dependency scope to Plan.
8. Select a Usage Type.
9. From the Available list, move the actions that trigger adding the group to a fulfillment plan to the Chosen list.
10. Save your work.
    
    - To save the scenario and see the details pane for the scenario, click **Save**.
    - To save the scenario and then define when the scenario runs during fulfillment, click **Save & Configure Execution Rules**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note To view the details and related scenarios for the step definition group, click the group and check the side panel. You can create a scenario from the side panel.
    
    If you configure a fulfillment scenario between a product class and a step group, and then another scenario between a product belonging to the product class and the same step group, then the scenario configured for the product is applied during plan generation.
    
    Define appropriate conditions to resolve the scenarios when multiple product-based or order-based fulfillment scenarios exist for an order.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Let’s say you create two products called HiTech ServerDrive and HiTech ServerDrive - Express under the classification Enterprise Server Components. To pull the units from the warehouse, you create a fulfillment step definition group called Standard Warehouse Processing.

Next, create a fulfillment scenario. Specify that the chosen action is Add, select the Standard Warehouse Processing step definition group, and select the Enterprise Server Components product classification.

Then, create another fulfillment scenario specifically for the HiTech ServerDrive - Express product and use the Express Delivery step group.

When HiTech ServerDrive is added to an order and the order is submitted, the Standard Warehouse Processing step definition group is added to the fulfillment plan. However, when HiTech ServerDrive - Express is added to the order, DRO recognizes the specific Express Delivery scenario defined for the product and uses the Express Delivery step group instead of the Standard Warehouse Processing step group from the product class.

This product-specific fulfillment scenario overrides the more general, class-based scenario, which helps HiTech to handle exceptions or special cases in their fulfillment process.

![A new fulfillment scenario](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_product_fulfillment_scenario.png)

- **[Define Conditions for a Product Fulfillment Scenario](https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_product_fulfillment_scenario.htm&release=264.0.0&type=5)**  
    After you've created a product fulfillment scenario, you can define conditions to determine whether the scenario is used during fulfillment.