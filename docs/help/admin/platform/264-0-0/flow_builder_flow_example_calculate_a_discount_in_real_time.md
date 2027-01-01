---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c2bffabda44ab5c676b08a9823a3b1135c197144017b5e314dc16c5a679f9e
title: Calculate and Display a Discount on One Screen Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_builder_flow_example_calculate_a_discount_in_real_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_builder_flow_example_calculate_a_discount_in_real_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f30d7a3865f960bd33a62258ac8e5e99a441a344ed0f9efadb0f78d468b33a5c
description: This example creates a single screen flow that uses reactive screen components to let sales reps instantly calculate and view product discounts.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Calculate and Display a Discount on One Screen Example

This example creates a single screen flow that uses reactive screen components to let sales reps instantly calculate and view product discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In this example, the screen includes a Data Table component with a list of opportunities that the sales rep can select from. The screen also includes a Slider component that represents the discount percentage. Finally, the screen includes a Display Text component that displays the discounted amount of the Opportunity.

1. Create a Screen flow.
    
    1. In the Automation app, click **New**.
    2. Click **Screen**.
    3. Click **Screen Flow**.
    4. Click **Create**.
    
    The new screen flow opens in Flow Builder.
2. Add a Get Records element to the flow.
    1. Click the plus icon.
    2. Click the **Get Records** element.
        
        ![Get records element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_get_records.png)
    3. Configure the Get Records element to retrieve and store a collection of Opportunities.
        
        ![The Get Records element where no conditions are specified and All records is selected under How Many Records to Store.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_get_records_config.png)
3. Add a screen to the flow.
    1. Click the plus icon.
    2. Click the **Screen** element.
        
        The new screen element opens.
        
        ![New screen window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_new_screen.png)
4. To show a list of opportunities that a sales rep can select from, add a Data Table component to the screen.
    1. In the Components panel, click **Data Table**.
    2. Configure the component with these values.
        
        API Name—Opportunities
        
        Label—Select an Opportunity
        
        Use Label as the table title—Select the checkbox
        
        Source Collection—The collection of opportunities that you retrieved from the Get Records element in step 2, Opportunities from Get\_Opportunites.
        
        Configure Columns—Specify the opportunity Name and Amount as two separate columns
        
        ![Data table configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_data_table_config.png)
5. To enable a sales rep to select a discount, add a Slider component to the screen.
    
    1. In the Components pane, click **Slider**.
    2. Configure the component with these values.
        
        API Name—Discount
        
        Label—Select a discount percentage
    
    ![Slider configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_slider_config.png)
6. To display the discounted amount of the opportunity, add a Display Text component to the screen.
    1. In the Components panel, click **Display Text**.
    2. In the configuration panel for the Display Text component, create a formula resource to calculate the discounted amount. For example: `{!Opportunities.firstSelectedRow.Amount}-({!Opportunities.firstSelectedRow.Amount}*({!Discount.value}/100))`.
        
        ![Reactive formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_discount_formula.png)
    3. Configure the component with these values.
        
        API Name—DiscountedAmount
        
        Text Box—Opportunity: {!Opportunities.firstSelectedRow.Name}`Discounted Amount: {!DiscountedAmountFormula}`
        
        This code displays the name of the first opportunity that the user selects in the Data Table component and calculates the discounted amount based on the Slider component value.
        
        ![Display text configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_screen_config.png)

The screen flow on the canvas includes two elements.

![Example screen flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_flow_nodes.png)

At runtime, the flow updates the Display Text component as the user selects opportunities and moves the slider.

![Screen at runtime](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_reactivity_example_runtime.png)