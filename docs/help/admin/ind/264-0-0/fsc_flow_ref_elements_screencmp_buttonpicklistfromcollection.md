---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be0f22b22a23d67d93157ed9316889bd9bb0aadc3fd42a6621c552e10a59acbd
title: "Flow Screen Input Component: Button Picklist from Collection"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_buttonpicklistfromcollection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_buttonpicklistfromcollection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9867df987caa35213ea2e3766987023976240de72b3d9ab03231b1e451692f9
description: Display labels from a collection variable in a list of buttons.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Button Picklist from Collection

Display labels from a collection variable in a list of buttons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![A Button Picklist from Collection component that allows a flow user to display labels from a collection variable in a list of buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_element_screencmp_buttonpicklistfromcollection.png)

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime and Mortgage permission set.

## Configure the Button Picklist from Collection Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d292279e94">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d292279e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Choice Labels</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">
              <p>Add a text collection variable containing choice labels to this component.
              </p>
              <p style="margin-bottom:0;">You can’t reorder choices or select the same choice twice.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Choice Values</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">Add a collection variable containing API values that correspond to the choice labels
              for this component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Help Text</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">Give your users more context for this screen component. The text you enter is
              available in an info bubble next to the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">User-friendly text that displays above the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Required</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">Requires users to select a value before they can move to the next screen.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e94 ">
              <samp class="parmname">Selected Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d292279e97 ">A variable containing default choice value.</td>

          </tr>
        </tbody>
      </table>

## Store the Button Picklist from Collection Component in the Flow

All attributes are available to store in flow variables, but the Selected Value attribute is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Selected Values attribute to a variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

#### See Also

- [Flow Screen Components Provided in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_custom_screen_components.htm&release=264.0.0&type=5 "Financial Services Cloud provides screen components that extend the types of input fields available in flow screens.")
- [Provided Flow Screen Components](https://help.salesforce.com/articleView?id=flow_ref_elements_screencmp.htm&language=en_US)