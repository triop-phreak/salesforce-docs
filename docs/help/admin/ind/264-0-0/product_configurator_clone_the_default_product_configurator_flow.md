---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f413401be477457bfcdbb4007608f8e8f0d75061aea7a885579d417020415cf
title: Clone and Customize the Default Product Configurator Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_clone_the_default_product_configurator_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_clone_the_default_product_configurator_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfb45f81ed0f087560e85aa1b81fd7981a96399a590b0939c6849862f2a6ff13
description: Use the Default Product Configurator Flow as a template to design a product configurator flow that determines the layout for presenting customizable product-related information in the user interface.
products:
  - Revenue Cloud
release: "264"
---
# Clone and Customize the Default Product Configurator Flow

Use the Default Product Configurator Flow as a template to design a product configurator flow that determines the layout for presenting customizable product-related information in the user interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d219213e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d219213e81 ">To clone the default product configurator flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d219213e81 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Click **Default Product Configurator Flow**.
3. In the Default Product Configurator Flow Builder, click **Save As New Flow**.
4. Enter a label for the flow.
    
    The flow API name automatically populates.
5. To change the default configurations of the flow, edit the screen element, select the relevant component, and update the necessary attributes.
    
    For example, select the Product Configurator Product Attributes component and update the necessary attributes. You can update the Attribute Categorization, Attribute Display, and Columns Attribute Display Style attributes of the Product Configurator Product Attributes component.
    
    ![Product Configurator Product Attributes screen component of the Default Product Configurator Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_default_flow_product_attributes_screen_component.png)
6. Save your changes, and activate the flow.

After you clone and customize the default configuration of the flow, you can customize the flow further to show [context fields](https://help.salesforce.com/s/articleView?id=ind.product_configurator_context_fields_flow_setup.htm&release=264.0.0&type=5 "Enable sales reps to edit context fields directly from the product option cards during bundle configurations. Context fields are derived from the configured context definition and differ from product attribute fields.") and [product attributes](https://help.salesforce.com/s/articleView?id=ind.product_configurator_attribute_display_flow.htm&release=264.0.0&type=5 "Show product attributes on the product option cards, where sales reps can edit them during bundle configurations.") on product option cards. You can then [define the product configuration flows for products and product classifications](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&release=264.0.0&type=5 "The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.").

#### See Also

- [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&language=en_US)