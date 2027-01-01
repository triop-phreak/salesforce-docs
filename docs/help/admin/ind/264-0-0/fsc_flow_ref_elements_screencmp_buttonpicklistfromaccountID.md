---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dede18d9c3f1ede5d23761fc33c8096802e8195e57b0b8bd841b63b5e06de1b
title: "Flow Screen Input Component: Button Picklist from Account ID"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flow_ref_elements_screencmp_buttonpicklistfromaccountID.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flow_ref_elements_screencmp_buttonpicklistfromaccountID.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f35462a35b2bb2f6e1bed768f6e5a05f7fa9fe7e780c096a97659418b5f200a2
description: Displays relevant information about all residential loan application and financial account records associated with the account ID of the logged in user in a button picklist. If the flow user selects a financial account, the control sets the case record to the associated financial account ID.
products:
  - Financial Services
release: "264"
---
# Flow Screen Input Component: Button Picklist from Account ID

Displays relevant information about all residential loan application and financial account records associated with the account ID of the logged in user in a button picklist. If the flow user selects a financial account, the control sets the case record to the associated financial account ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For information about adding screen components to your flow screen, see [Flow Element: Screen](https://help.salesforce.com/articleView?id=flow_ref_elements_screen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This screen component requires Lightning runtime.

## Configure the Button Picklist from Account ID Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342624e87">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d342624e90">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname" id="fsc_flow_ref_elements_screencmp_buttonpicklistfromaccountID__screencmp_common_apiName_label"><a name="fsc_flow_ref_elements_screencmp_buttonpicklistfromaccountID__screencmp_common_apiName_label"><!-- --></a>API Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" id="fsc_flow_ref_elements_screencmp_buttonpicklistfromaccountID__screencmp_common_apiName_description" style="vertical-align:top;" headers="d342624e90 ">
              <span>An API name can include underscores and
                alphanumeric characters without spaces. It must begin with a letter and can’t end with an
                underscore. It also can’t have two consecutive underscores.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Choice Labels</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">
              <p>Add a text collection variable containing choice labels to this component.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You
                    can’t reorder choices or select the same choice twice.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Choice Values</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">Add a collection variable containing API values that correspond to the choice labels
              for this component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Help Text</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">Give your users more context for this screen component. The text you enter is
              available in an info bubble next to the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Label</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">User-friendly text that displays above the component.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Required</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">Requires users to select a value before they can move to the next screen.</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e87 ">
              <samp class="parmname">Selected Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d342624e90 ">A variable containing default choice value.</td>

          </tr>
        </tbody>
      </table>

## Store the Button Picklist from Account ID Component in the Flow

All attributes are available to store in flow variables, but the Selected Value attribute is the most likely attribute to store. The value is assigned when the user navigates to the next screen.

To store the user’s action, map the Selected Values attribute to a variable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_tip.png)

Tip By default, screen components that require Lightning runtime have no memory. If a user enters a value, navigates to another screen, and returns to the component’s screen, the user-entered value is lost. To enable a flow to remember the value of an attribute, set the attribute. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.