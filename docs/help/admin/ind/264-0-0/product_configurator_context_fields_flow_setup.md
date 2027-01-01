---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 796958e5dea38c0c204a2f99cb8fcbdc875a54c63297b13094fc5aefcf2e585c
title: Configure Editable Context Fields for Product Option Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_context_fields_flow_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_context_fields_flow_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a166c3357390378771e8740f6b79db3833f9aa4dd71da2c6cbb5b8fc95f4c38
description: Enable sales reps to edit context fields directly from the product option cards during bundle configurations. Context fields are derived from the configured context definition and differ from product attribute fields.
products:
  - Revenue Cloud
release: "264"
---
# Configure Editable Context Fields for Product Option Cards

Enable sales reps to edit context fields directly from the product option cards during bundle configurations. Context fields are derived from the configured context definition and differ from product attribute fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d46825e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46825e80 ">To create and edit a product configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46825e80 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

Before you select the context fields to be shown on the product option cards, verify that these fields are mapped to an object field and that the object field is editable. Only the context fields that meet this criteria are editable in Product Configurator.

## Verify Object Mapping for Editable Context Fields

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Open the extended SalesTransactionContext context definition that's configured for your default pricing procedure, and go to the Map Data tab.
3. From the quick action menu of QuoteEntitiesMapping, select **Edit SObject Mapping**, and then click **Map**.
4. Make sure that you are on the Object Mapping tab, and then select the SalesTransactionItem node.
5. From the list of mapped attributes, search for the attribute that you want to add to the product option cards and check if it’s mapped to an object field.
6. Go to the object management settings for the mapped field’s object and [verify that the field is editable](https://help.salesforce.com/s/articleView?id=platform.checking_field_accessibility_for_a_particular_field.htm&language=en_US).
    
    To make a context field non-editable on the option card, you can [revoke edit access](https://help.salesforce.com/s/articleView?id=platform.checking_field_accessibility_for_a_particular_field.htm&language=en_US) for the mapped field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If a context field is mapped to an object field with a different data type, Configurator ignores the data type of the object field that's defined in the Object Manager. Instead, Configurator uses the data type defined for the context field in the context definition.

## Select a Context Definition and Add Context Fields

1. From Setup, in the Quick Find box, enter Flow, and then select **Flows**.
2. Open your product configurator flow.
3. Edit the screen element and select the **Product Configurator Option Groups** component.
4. For the Context Definition attribute, select the extended SalesTransactionContext context definition that's configured for your default pricing procedure.
5. Add the context fields that you want to show on the product option card.
    
    You can add 10 context fields in total.
    
    1. Select up to 5 context fields from the first Available fields section. These fields appear on the first row of the option card. 
        
        ![Flow component that shows the selection of the Context Definition flow attribute and context definition fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_option_groups_flow_component_context_fields.png)
    2. Additionally, you can select 5 more context fields from the second Available fields section. These fields appear on the second row of the product option card.
    
    The Name, Quantity, Product Selling Model, and Price fields have fixed positions and always appear on top of the option card, regardless of the Available fields section from which you add them in the flow setup. Name is a mandatory field and is always displayed.
6. Save your changes and activate the flow.