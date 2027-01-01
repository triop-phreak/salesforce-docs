---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc9d1fb35adc7b1bba90261a963dcdbc18de880682bf503293e7aad8cdd54a66
title: "Flow Screen Input Component: Button Picklist from Field"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_buttonpicklistfromfield.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_buttonpicklistfromfield.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1345fdc7562e211dd0ab2f6c2cefa0f07054e1bce22b9e9755de1779506bcec3
description: Display labels from a collection variable in a list of buttons.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Button Picklist from Field

Display labels from a collection variable in a list of buttons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![A Button Picklist from Field component that allows a flow user to display labels from a field in a list of buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_element_screencmp_buttonpicklistfromfield.png)

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Button Picklist from Field Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274854e94">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274854e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e94 ">
              <samp class="parmname">Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e97 ">
              <p>User-friendly text that displays above the component.</p>
              <p style="margin-bottom:0;">This attribute accepts
                single-value resources. The value is treated as text.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e94 ">
              <samp class="parmname">Object API Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e97 ">The API name of the object that the picklist field belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e94 ">
              <samp class="parmname">Picklist API Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e97 ">The API name of the picklist field.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e94 ">
              <samp class="parmname">Required</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e97 ">Requires users to select a value before they can move to the next screen.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e94 ">
              <samp class="parmname">Selected Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d274854e97 ">The default value for the component.</td>

          </tr>
        </tbody>
      </table>

## Store the Button Picklist from Field Component in the Flow

All attributes are available to store in flow variables, but the Selected Value attribute is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Selected Value attribute to a variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

#### See Also

- [Flow Screen Components Provided in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_custom_screen_components.htm&release=264.0.0&type=5 "Financial Services Cloud provides screen components that extend the types of input fields available in flow screens.")
- [Provided Flow Screen Components](https://help.salesforce.com/articleView?id=flow_ref_elements_screencmp.htm&language=en_US)