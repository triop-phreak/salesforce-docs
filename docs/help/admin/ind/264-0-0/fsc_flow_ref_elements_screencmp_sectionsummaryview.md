---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6eace7c3f7526f49f0fe4bbfef49912c7e57813f138a4f2efd6bfbf5f1dbe94
title: "Flow Screen Input Component: Section Summary View"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_sectionsummaryview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_sectionsummaryview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe07ae0ddcc97be9735e23440227a988bfe386e33d9e57cd411024c9b992ab0
description: Displays selected mortgage objects based on the Unified Residential Loan Application (URLA). All objects in the collections variable for the Section Summary component must be API names of Mortgage objects.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Section Summary View

Displays selected mortgage objects based on the Unified Residential Loan Application (URLA). All objects in the collections variable for the Section Summary component must be API names of Mortgage objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Screenshot of summary view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flows/summary_view_sections.png)

Establish the access mode (read only, view/edit) for section records.

Select which sections to display and the order in which they’re presented in the Section Summary panel.

For information about adding screen components to your flow screen, see [Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Section Summary View Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370927e104">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370927e107">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Choice Labels</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">
              <p>Add a text collection variable containing choice labels to this component.
              </p>
              <p style="margin-bottom:0;">You can’t reorder choices or select the same choice twice.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Choice Values</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">Add a collection variable containing API values that correspond to the choice labels
              for this component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Help Text</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">Give your users more context for this screen component. The text you enter is
              available in an info bubble next to the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">User-friendly text that displays above the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Required</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">Requires users to select a value before they can move to the next screen.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e104 ">
              <samp class="parmname">Selected Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d370927e107 ">A variable containing default choice value.</td>

          </tr>
        </tbody>
      </table>

## Store the Section Summary View Component in the Flow

All attributes are available to store in flow variables, but the Selected Value attribute is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Selected Values attribute to a variable. This collection variable contains the API names of the summary sections to display to the flow user at run time.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the these, the value is lost. a) Navigates to another screen and returns to the component’s screen. b) Pauses the flow then resumes it. c) Navigates to the next screen and triggers an input validation error.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.