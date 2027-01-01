---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06f74716cee90b831c8cf8bb4bbfd86ef4e21458f85ba342801d594616adfbc7
title: Configure Interactions in the Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamic_interactions_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamic_interactions_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3afeeecb827813554736b2893f4f5ef8efaeb0da0fea158d71f75e590e3b539
description: After you have a custom source component with exposed events in your org, you can assign event targets and configure the event interactions in the Lightning App Builder.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Configure Interactions in the Lightning App Builder

After you have a custom source component with exposed events in your org, you can assign event targets and configure the event interactions in the Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162299e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162299e82 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162299e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter App Builder, then select **Lightning App Builder**.
2. Edit an existing app page, or click **New** to create one.
3. In the Lightning App Builder, add a custom source component to your page.
    
    If you don’t have target components on your page, add those too.
4. Click the source component on the canvas.
5. In the properties pane, click the **Interactions** tab.
6. Under the desired event, click **Add Interaction**.
    
    The properties pane changes to show you the interaction details.
7. Select an interaction.
    
    Currently, the only interaction available is Update Properties.
8. Select the target component for the interaction.
    
    Components are listed with their region location to help you select the correct component when you work on pages with components spread across multiple regions.
    
    ![Interaction details pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/di_interaction_details.png)
9. Configure the target component properties.
    
    When you select a target component, its properties appear in the Interaction Details pane. There you define the value that you want each target property to have when the interaction happens. If you leave a target property blank, its value remains unchanged when the event triggers.
    
    To [use an expression to define a target property value](https://help.salesforce.com/s/articleView?id=platform.dynamic_interactions_expressions.htm&release=264.0.0&type=5 "An expression is a small chunk of code that can be evaluated to a value. It can be as literal and simple as 1+1 or a more complex combination of variables, operators, and functions. One expression is supported for Dynamic Interactions in the Lightning App Builder: {!Event.eventPropertyName}. You can use this expression when setting target component property values in the Lightning App Builder UI and in Metadata API. The value of the eventPropertyName part of the expression varies based on which properties the developer makes available for the event in the source component.") dynamically, click ![Expression button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/di_expression_icon.png).
    
    Checkbox properties have a **No change** option. If you’ve changed the value of a checkbox property, use this option to reset it back to its original value, and to indicate that you want its value to remain unchanged when the event triggers.
10. Save the page.

#### See Also

- [Dynamic Interactions in the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.dynamic_interactions_overview.htm&release=264.0.0&type=5 "Dynamic Interactions is part of our continuing drive to make Lightning pages more dynamic and interactive. With Dynamic Interactions, an event occurring in one component on a Lightning page, such as the user clicking an item in a list view, can update other components on the page. Dynamic Interactions lets admins create applications with components that communicate and transform based on user interactions, all in the Lightning App Builder UI. It unlocks capabilities that previously were reserved only for developers.")
- [Dynamic Interactions Considerations](https://help.salesforce.com/s/articleView?id=platform.dynamic_interactions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with Dynamic Interactions.")