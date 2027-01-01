---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35c5d21b9e103d09542269b8f8bedb896e0ddd3cd80b9a075ded3320415c6bc5
title: Message Screen Output Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screencmp_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13aa170f177b01002c85b92079e37b73f5c4124434b912d1211dfa122b677535
description: Show screen reader-compatible status messages with different message types that each have their own styling. The types include informational, success, warning, and critical.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Message Screen Output Component

Show screen reader-compatible status messages with different message types that each have their own styling. The types include informational, success, warning, and critical.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

The Message component allows you to create accessible status messages that display to users when specific criteria are met. These messages are designed to be screen reader-friendly and follow Salesforce Lightning Design System standards.

This is how an informational Message component looks at runtime.

![Message screen component at runtime](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/message_screencmp_runtime.png)

![Example Use Cases](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example Use Cases

- Display a critical error message when a user enters a duplicate social security number that already exists in the system.
- Show a warning when data entry exceeds allowed thresholds or limits.
- Present a success message when a form is completed correctly.
- Provide informational messages to guide users through complex form requirements.

## Configure the Message Component

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e103">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e106">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e103 ">
              <strong class="uicontrol">API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e106 ">
              <p>The API name of the component.</p>
              <p style="margin-bottom:0;">An API name can include underscores and alphanumeric characters without spaces.
                It must begin with a letter and can’t end with an underscore. It also can’t have
                two consecutive underscores.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e103 ">Message Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e106 ">
              <p>Select the visual style that determines the look and feel of the message.
                Available types include:</p>
              <ul>
                <li>
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Informational</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Display helpful or descriptive text to users.</dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Icon: <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:27px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/message_cmp_info.png" alt="Icon for information message"></span></dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Color: Gray</dd>

                  </dl>

                </li>

                <li>
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Success</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Notify users that something worked correctly.</dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Icon: <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:27px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/message_cmp_success.png" alt="Icon for success message"></span></dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Color: Green</dd>

                  </dl>

                </li>

                <li>
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Warning</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Tell users they might want to reconsider their input.</dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Icon: <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:27px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/message_cmp_warning.png" alt="Icon for warning message"></span></dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Color: Orange</dd>

                  </dl>

                </li>

                <li>
                  <dl>

                    <dt style="font-weight:bold;padding-top:.25rem;">Critical</dt>

                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Notify a user that there is a problem.</dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Icon: <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:27px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/message_cmp_critical.png" alt="Icon for critical message"></span></dd>
                    <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Color: Red</dd>

                  </dl>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e103 ">Message Content</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e106 ">The text to display to the user. To reference a component's value from the same
              screen in the message, use a formula resource.</td>

          </tr>
        </tbody>
      </table>

## Multiple Messages

You can configure multiple messages with different criteria and message types for a screen. For example, add a success Message component, and set it to show when a user does something correctly. Then add a critical Message component that's set to show if they do something incorrectly.

## Set the Component Visibility

Specify the logic that determines when the flow displays the component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e289">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e292">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e289 ">
              <strong class="uicontrol">When to Display Component</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e292 ">
              <p>Configure when the component is displayed by using conditional logic. </p>
              <p>You can set the components to:</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Always</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Always display the component.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When all conditions are met (AND)</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Display the component when all of the conditions that you define are met.
                  Define at least one condition.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When any condition is met (OR)</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Display the component when at least one of the conditions that you define is
                  met. Define at least one condition.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When custom conditional logic is met</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Display the component when the condition logic that you define is met.
                  Define at least one condition and specify condition logic.</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

## Specify the Behavior of Values on Revisited Screens

Specify what this component does when a user enters a value, navigates to a previous screen, and then returns to the screen with this component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e380">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301429e383">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e380 ">
              <strong class="uicontrol">Use values from when the user last visited this screen</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e383 ">The component retains the values that the user specified and doesn’t update the
              values to reflect changes made on previous screens.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e380 ">
              <strong class="uicontrol">Refresh inputs to incorporate changes elsewhere in the flow</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d301429e383 ">
              <p>The component updates the user-specified values to reflect changes made on
                previous screens.</p>
              <p style="margin-bottom:0;" id="flow_ref_elements_screencmp_message__d5410e119"><a name="flow_ref_elements_screencmp_message__d5410e119"><!-- --></a>If you pause and then
                resume the flow, the flow retains user-specified values only in Checkbox, Checkbox
                Group, Currency, Long Text Area, Multi-Select Picklist, Number, Password,
                Picklist, Radio Buttons, and Text components.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- Only reactive formula operators are supported for conditions that evaluate components on the same screen. For supported operators, see [Reactive Screen Flow Formula Operators](https://help.salesforce.com/s/articleView?id=platform.flow_build_reactive_screen_flow_formula_operators.htm&release=264.0.0&type=5 "A subset of the formula operators supported in screen flows support reactivity.").
- Messages are read by screen readers with appropriate ARIA alert roles for accessibility.
- To show a message when the screen loads, use the Information type. Success, Warning, and Critical message types cause a screen reader error on screen load. Always set conditional visibility for Success, Warning, and Critical message types, otherwise they can cause issues with screen readers.