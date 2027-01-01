---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afb78889aff7653bad27d18eaa7f782f6ebd380d67e127aa05f022d02cdd95af
title: "Flow Screen Input Component: Screen Button"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_screenbutton.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_screenbutton.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e1f4035a86d792025949b0c636dfdb4cae7a69533872e0176c9402431801a7b
description: Add a custom button to the body of your screen.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Screen Button

Add a custom button to the body of your screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![A Screen Button component that allows a flow user to display a custom button in the body of a screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/fsc_flow_element_screencmp_screenbutton.png)

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Screen Button Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353190e94">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353190e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d353190e94 ">
              <samp class="parmname">Button Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353190e97 ">
              <p>Whether the button was clicked.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value Boolean
                resources.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d353190e94 ">
              <samp class="parmname">Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353190e97 ">
              <p>The label for the button.</p>
              <p style="margin-bottom:0;">This attribute accepts single-value resources. The value
                is treated as text.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Store the Screen Button Component’s Values in the Flow

All attributes are available to store in flow variables, but Button Value is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Button Value attribute to a Boolean flow variable or a Boolean field on a record variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

#### See Also

- [Flow Screen Components Provided in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_custom_screen_components.htm&release=264.0.0&type=5 "Financial Services Cloud provides screen components that extend the types of input fields available in flow screens.")
- [Provided Flow Screen Components](https://help.salesforce.com/articleView?id=flow_ref_elements_screencmp.htm&language=en_US)