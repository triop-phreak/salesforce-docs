---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec2bbef341397a14060183f37ea88a3158f5a87cbf6c8cd77f88a04bb583758
title: Common Omniscript Element Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_common_omniscript_element_properties_definitions__10687.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13891430a75aa9cd035f91853d58e6cbc6f885ed1b32e9a0df068d98c239dbb7
description: Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.
products:
  - Omnistudio
release: "264"
---
# Common Omniscript Element Properties

Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107675e34">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107675e40">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Add Condition</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>Add additional test conditions to an element's Conditional View.</p>
            <p style="margin-bottom:0;">See
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&amp;release=264.0.0&amp;type=5" title="With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.">Conditionally Display Omniscript Elements</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Add Group</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Group conditions to create complex expressions. A group enables a set of
              conditionals to have a separate AND/OR operator. For example, you can
              connect two groups with OR, but inside of each group you can use AND to
              ensure the group tests are true.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Available For Prefill When Hidden</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Data JSON can prefill the element when it’s hidden by a conditional.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Autocomplete Input</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Enable users to automatically complete values according to the input's information
              type. For example, adding <kbd>tel</kbd> to a Telephone input element
              enables automatic completion for phone numbers. For a full list of attributes, see
              <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete" target="_blank">HTML attribute: autocomplete</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Conditional View</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>If conditions in this field are met, the element displays become
              editable or are marked as required. The Value field supports merge
              syntax.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&amp;release=264.0.0&amp;type=5" title="With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.">Conditionally Display Omniscript Elements</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Conditional Type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>Condition types determine whether an element shows disables read only or
              becomes required when the conditions evaluate to true.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&amp;release=264.0.0&amp;type=5" title="With the Conditional View property, you can hide an element or a group of elements in a block or step based on certain conditions. Every step, block, or element supports at least one conditional view. Elements contain up to three conditional view options depending on the type of element. For example, an action outside of a step doesn’t have a Read-Only option since the action isn’t visible.">Conditionally Display Omniscript Elements</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Control Width</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Displays the width of the control on the page, using a range of 1-12.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Default Value</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>Sets a default value for the element. If the element has been prefilled
              with a value, the default value doesn’t overwrite the prefilled value.
              Supports merge syntax.</p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_default_value_for_an_element_22037.htm&amp;release=264.0.0&amp;type=5" title="The Default Value property sets the JSON value of an element to a static value by default. The default value is overwritten if the element is prefilled from an Omnistudio Data Mapper or JSON response. The Default Value property is available for the Input elements (except Custom LWC, Disclosure, File, Image, and Password).">Set a Default Value for an Omniscript Element</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Element Name</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">The unique identifier for the element. Element Names can’t contain spaces
              and must be unique in an Omniscript.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Field Width</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Displayed if the <strong class="uicontrol">Label outside of field</strong> checkbox is
              checked. Specifies the width of the input field separate from the Control
              Width. Useful if the label is longer than the expected input.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Help Text</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">The text displayed when the user hovers over the help icon.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Help</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Determines if a help icon is displayed to the user.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Help Text Position</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Specifies the help text's position.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Internal Notes</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>Add notes about this element for reference during design. Internal notes
              appear only in the Omniscript designer and aren't shown to users at
              runtime.</p>
            <p style="margin-bottom:0;">The field is labeled Internal Notes for Step elements and Notes for
              all other Omniscript elements. After editing and saving the field in the Omniscript
              designer, refresh the designer and select the element again to see the updated
              value. At runtime, the saved value is visible but cannot be edited.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Label outside of field</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">For input components, specifies whether the label displays outside the
              field. Valid only when using the Lightning Experience.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Label</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Display a label for the control.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Mask</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>Sets the format for user input. Use <strong class="uicontrol">A</strong> for any letter,
              <strong class="uicontrol">9</strong> for any number, <strong class="uicontrol">*</strong> for any
              character, and <strong class="uicontrol">[ ]</strong> to enclose optional characters.
              For example, <strong class="uicontrol">(999) 999-9999</strong> matches any US-based
              phone number. For more information about patterns, see <strong class="uicontrol">Pattern
                Mask</strong> at <a href="https://imask.js.org/guide.html#masked-pattern" target="_blank">https://imask.js.org/guide.html#masked-pattern</a>.
            </p>
            <p style="margin-bottom:0;">When you set the Mask property on text fields, Salesforce shows the default
              error message instead of custom error messages for those fields.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Maximum Length</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Maximum number of characters the user can enter.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Minimum Length</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Minimum number of characters the user can enter.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Options</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">An array of input selections for dropdown, multi-select, and radio button
              controls.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Pattern Error Text</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Message displayed if the input doesn’t match the expression.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Pattern</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">The pattern flag is used to enforce data validation before submitting.
              Currently, complex patterns aren’t supported, but simple pattern matching
              works. The patterns accept regular expressions (regex), and custom error
              text.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Placeholder</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Displays placeholder text in empty fields. Placeholder text isn’t applicable
              if masking is enabled.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Read-Only</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">If true, the user can’t modify the value in the field.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p>
              <strong class="uicontrol">Copy Elements</strong>
            </p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Repeat</strong> (in the designer for a managed package)</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p>If true for an element or block, a user can click + to copy the element or
              blocks of elements on the form.</p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_prefill_repeatable_blocks_21959.htm&amp;release=264.0.0&amp;type=5" title="Prefill repeatable blocks with data by passing data to the block in an array format.">Prefill Repeatable Blocks</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p>
              <strong class="uicontrol">Clone When Repeating</strong>
            </p>
            <p style="margin-bottom:0;"><strong class="uicontrol">Repeat Clone</strong> (in the designer for a managed
              package)</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">If true, any values from the element or block of elements are copied to
              repeated instances of the element or block.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Limit Repeat</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Specifies the number of times this element can be repeated. For example, to
              set a maximum of two repetitions, set Repeat Limit to 1.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Required</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Specifies whether the user must enter a value in order to submit the
              form.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Show/Hide Operator</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Determines whether multiple conditions must be met to render an Omniscript.
              When set to <strong class="uicontrol">All Conditions Are Met</strong>, an AND operator
              checks if all conditions are valid. When set to <strong class="uicontrol">Any Condition
                Is Met</strong>, an OR operator checks if any of the conditions are
              valid.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Show Message As</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Display the message inline or as a toast.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Toast Mode</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Determines the persistence of the toast. Sticky mode shows the toast until
              the user closes the message. Pester displays the toast for three seconds.
              Dismissable displays the toast for three seconds or until the user closes
              it.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Extra Payload</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Sends additional Key/Value pairs. Supports merge field syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Class</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Specify a Vlocity Open Interface Class.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Method</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Specify a Vlocity Open Interface Method.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e34 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Remote Options</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107675e40 ">
            <p style="margin-bottom:0;">Key/value pairs that specify additional class invocation options.</p>
          </td>

        </tr>
      </tbody>
    </table>