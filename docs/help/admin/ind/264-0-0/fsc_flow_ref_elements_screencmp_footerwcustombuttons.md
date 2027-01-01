---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7bb3fd4d42e931985f24e66218075fdc3b03c7d7df51f964a2b1ef7bce9579c
title: "Flow Screen Input Component: Footer with Customizable Buttons"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_footerwcustombuttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_footerwcustombuttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c854c5e9e384ff90ee9eea0e407fa5eeba69a0632f9557d519ff7572174583fc
description: Display a custom button in the flow screen footer, customize text for the Next button, and controls display of the Previous button.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Footer with Customizable Buttons

Display a custom button in the flow screen footer, customize text for the Next button, and controls display of the Previous button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![A Footer with Custom Buttons component that allows a flow user to add a custom button to the footer, customize the Next button label, and hide the Previous button..](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_element_screencmp_footerwcustombuttons.png)

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Footer with Custom Buttons Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352780e94">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352780e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e94 ">
              <samp class="parmname">Custom Button Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e97 ">
              <p>The label for the custom button.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value resources. The
                value is treated as text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e94 ">
              <samp class="parmname">Custom Button Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e97 ">
              <p>Whether the button was clicked.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value Boolean
                resources.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e94 ">
              <samp class="parmname">Next Button Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e97 ">
              <p>The label for the Next button.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value resources. The
                value is treated as text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e94 ">
              <samp class="parmname">Show Previous Button</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352780e97 ">
              <p>Whether the Previous button is displayed.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value
                Boolean resources.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store the Footer with Custom Buttons Component in the Flow

All attributes are available to store in flow variables, but Custom Button Value is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Custom Button Value attribute to a Boolean flow variable or a Boolean field on a record variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

#### See Also

- [Flow Screen Components Provided in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_custom_screen_components.htm&release=264.0.0&type=5 "Financial Services Cloud provides screen components that extend the types of input fields available in flow screens.")
- [Provided Flow Screen Components](https://help.salesforce.com/articleView?id=flow_ref_elements_screencmp.htm&language=en_US)