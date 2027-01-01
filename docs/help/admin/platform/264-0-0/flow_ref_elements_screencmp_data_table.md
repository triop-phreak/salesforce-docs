---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f01542736de6f83fa9b72e0b79c365a0beb9d56722cfcdd80824284b1fedb015
title: Data Table Screen Input Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screencmp_data_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_data_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b88376d663e2d626c2bcb223f0971b9544f4bba6191eff32f1c7983a3be8ca7
description: Display a collection of records in a table so that the user running the flow can select records. The flow stores the selected records as flow variables that the rest of the flow can act on.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Data Table Screen Input Component

Display a collection of records in a table so that the user running the flow can select records. The flow stores the selected records as flow variables that the rest of the flow can act on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Configure the Name and Label

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e68">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e68 ">
              <strong class="uicontrol">API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e71 ">
              <p>The API name of the component.</p>
              <p style="margin-bottom:0;">An API name can include underscores and alphanumeric characters without spaces.
                It must begin with a letter and can’t end with an underscore. It also can’t have
                two consecutive underscores.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e68 ">
              <strong class="uicontrol">Use Label as the table title</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e71 ">Indicates whether to show the label value preceding the table when you run the
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e68 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e71 ">The text for the table title. The title appears above the table only when you select
              <strong class="uicontrol">Use Label as the table title</strong>.
            </td>

          </tr>
        </tbody>
      </table>

## Configure the Data Table Source

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e144">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e147">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e144 ">
              <strong class="uicontrol">Source Collection</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e147 ">
              <p>For API version 65 and later, a collection of records or a collection of
                Apex-defined data types to populate the table.</p>
              <p>For API version 64 and earlier, a collection of records that are used to populate
                the table.</p>
              <p>Collection properties in an Apex-defined data type can’t appear as columns.</p>
              <p style="margin-bottom:0;">If you use the Get Records flow element to retrieve the records to show in the
                table, select <strong class="uicontrol">Choose fields and let Salesforce do the rest</strong>
                for the best performance.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e144 ">
              <strong class="uicontrol">Show search bar</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e147 ">Enables users to search and filter their record results.</td>

          </tr>
        </tbody>
      </table>

## Configure Row Selection

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e214">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e217">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e214 ">
              <strong class="uicontrol">Row Selection Mode</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e217 ">
              <p>Indicates how many rows the user can select in the table. You can set the value to:</p>
              <dl>
                <dt style="font-weight:bold;padding-top:.25rem;">Multiple</dt>
                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The user can select any number of rows between the Minimum Row Selection and Maximum
                  Row Selection values.</dd>
                <dt style="font-weight:bold;padding-top:.25rem;">Single</dt>
                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The user can select up to one row.</dd>
                <dt style="font-weight:bold;padding-top:.25rem;">View only</dt>
                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The user can’t select any rows.</dd>
              </dl>
              <p style="margin-bottom:0;">If you set the mode to single and make it required, or if you set the minimum and maximum
                row selection to 1, Salesforce uses a radio button at run time. Otherwise,
                Salesforce uses checkboxes at run time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e214 ">
              <strong class="uicontrol">Minimum Row Selection</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e217 ">Specifies the minimum number of rows that the user must select.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e214 ">
              <strong class="uicontrol">Maximum Row Selection</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e217 ">Specifies the maximum number of rows that the user can select.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e214 ">
              <strong class="uicontrol">Default Selection</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e217 ">
              <p>A collection that specifies which records to preselect in the table. </p>
              <p>The
                component matches each record in the collection to a table row by its Unique
                Identifier value. Records that don’t match a row in the table are ignored. If the
                collection has more records than the Maximum Row Selection value, only the first
                records, up to the maximum, are selected.</p>
              <p style="margin-bottom:0;">For example, you want to preselect
                an account’s primary contacts when the screen appears. Use a Get Records element to
                retrieve all of the account’s contacts, and a second Get Records element to
                retrieve only the primary contacts. Set the first collection as the Source
                Collection and the second collection as the Default Selection. The primary
                contacts are selected when the screen appears, and the user can change the
                selection.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e214 ">
              <strong class="uicontrol">Unique Identifier</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e217 ">
              <p>Required. The field used to identify each record. The field requires a unique
                value for each record, such as an ID or API name.</p>
              <p style="margin-bottom:0;">To make sure your Data Table component works as expected, provide a unique identifier. If you select a field that
                can have duplicate values, selection behavior can be incorrect and unpredictable,
                such as selecting multiple unintended rows.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Configure the Data Table Columns

To add the first column to the table, configure these fields. To add subsequent columns, click **Add column**. Drag the columns to reorder them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e335">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e338">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 ">
              <strong class="uicontrol">Source Field</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">
              <p>The field from the Source Collection object to show in the column.</p>
              <p>Fields with
                the anyType data type, such as the NewValue field of the AccountHistory object, are
                unsupported.</p>
              <p style="margin-bottom:0;">If you use a field that has a namespace, add the namespace to the
                beginning of the source field. For example, if your field’s namespace is Acme,
                enter <kbd>Acme__FieldName__c</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 "><strong class="uicontrol">Display Options</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">
              <p>Available only when the Source Field is a lookup field.</p>
              <ul>
                <li><strong class="uicontrol">Show record name</strong>: Optional. Specifies whether to show
                  the name of the related record instead of its Salesforce ID at run time. The
                  name is the value of the field marked Name on the related record. This option
                  also works for polymorphic lookup fields. The
                  option is selected by default. When you select this option, the sort and search
                  options are unavailable. The related record name appears at run time only if the
                  user has access to the related record object.</li>

                <li><strong class="uicontrol">Link to record</strong>: Optional. Specifies whether to make the
                  name of the related record a hyperlink that opens the related record in a new
                  tab. When you select <strong class="uicontrol">Show record name</strong>,
                  <strong class="uicontrol">Link to record</strong> is selected by default.
                </li>

              </ul>
              <p>At run time, the column shows:</p>
              <ul>
                <li>A hyperlinked record name, when you select both options.</li>

                <li>A plain-text record name, when you select <strong class="uicontrol">Show record
                    name</strong> and deselect <strong class="uicontrol">Link to record</strong>.</li>

                <li>The Salesforce ID, when you deselect both options.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 ">
              <strong class="uicontrol">Custom column label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">Indicates whether to display the column label value you specify as the column
              header.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">If you select <strong class="uicontrol">Custom column label</strong>, enter the text to
              show as the column header. Screen readers also read this text. If you don’t select
              <strong class="uicontrol">Custom column label</strong>, the column header uses the translated
              label of the source field.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 ">
              <strong class="uicontrol">Default Text Overflow Mode</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">
              <p>Specifies how text that is longer than the width of the column appears. You can
                set the value to:</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Wrap Text</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The screen shows the text on multiple lines.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Clip Text</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The screen truncates the text to fit.</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e335 ">
              <strong class="uicontrol">Let Users Modify Data Table</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e338 ">
              <p>Allows users to modify fields in the Data Table at run time.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Sort column values</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">At flow run time, users can sort data by clicking the column header.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Edit column values</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">At flow run time, users can update these supported record and Apex field
                  types. <ul>
                    <li>Record field types: Boolean, Number, Currency, Phone, Email, Percent,
                      Text, Text Area</li>

                    <li>Apex field types: Boolean, String, Integer, Long, Double, Decimal,
                      Id</li>

                  </ul>
                  <p style="margin-bottom:0;">When editing a field, users click <strong class="uicontrol">Confirm</strong> to
                    apply changes or <strong class="uicontrol">Cancel</strong> to revert to the last
                    confirmed value. If multiple rows are selected, users can update all
                    selected items.</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

## Set the Component Visibility

Specify the logic that determines when the flow displays the component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e547">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e550">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e547 ">
              <strong class="uicontrol">When to Display Component</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e550 ">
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

## Store the Data Table Component’s Values in the Flow

The flow stores values automatically. If you store values manually, store the attribute’s output value in a variable.

To use the values later in the flow, select them from the resource picker under the component’s API name.

To store values manually, select **Manually assign variables (advanced)**.

You can store all attributes in flow variables. These are the attributes you’re most likely to use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e657">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e660">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e657 ">
              <strong class="uicontrol">First Selected Row</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e660 ">The first record that the flow user selects, counting from the top of the table. If a
              user selects multiple records, this is the topmost one.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e657 ">
              <strong class="uicontrol">Selected Rows</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e660 ">
              <p>The list of records that the user selects. The records appear in order of their
                position in the table from top to bottom.</p>
              <p style="margin-bottom:0;">To check whether the user selected
                anything, use a Decision element to test whether Selected Rows is empty. If
                Minimum Row Selection is 1 or more, users can’t continue without selecting a
                row.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e657 ">
              <strong class="uicontrol">Edited Rows</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e660 ">A list of records that the user edits. Available in API version 66.0 and
              later.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip By default, screen components that run on Lightning runtime version 58 and prior have no memory. If a user enters a value, and then does one of the following, the value is lost.

- Navigates to another screen and returns to the component’s screen.
- Pauses the flow then resumes it.
- Navigates to the next screen and triggers an input validation error.

Setting the attribute enables a flow to remember the value. The flow stores the value automatically. If you store values manually, store the attribute’s output value in a variable.

## Validate Input

Provide a formula that evaluates whether what the user entered is valid and the error message to display if invalid.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e750">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e753">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e750 ">
              <strong class="uicontrol">Error Message</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e753 ">Specify the error message that appears below the component if the user enters
              an invalid value.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e750 ">
              <strong class="uicontrol">Formula</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e753 ">
              <p>Provide a formula expression that returns a Boolean value.</p>
              <p>If the formula expression evaluates to <samp>true</samp>, the
                input is valid. If the formula expression evaluates to
                <samp>false</samp>, the error message appears below the
                component.
              </p>
              <p style="margin-bottom:0;">If the user leaves the field blank and the field isn’t required, the flow doesn’t
                perform the validation. If the user leaves the field blank and the field is
                required, the flow shows the default error message and not your custom error
                message.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e823">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d160046e826">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e823 ">
              <strong class="uicontrol">Use values from when the user last visited this screen</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e826 ">The component retains the values that the user specified and doesn’t update the
              values to reflect changes made on previous screens.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e823 ">
              <strong class="uicontrol">Refresh inputs to incorporate changes elsewhere in the flow</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d160046e826 ">
              <p>The component updates the user-specified values to reflect changes made on
                previous screens.</p>
              <p style="margin-bottom:0;" id="flow_ref_elements_screencmp_data_table__d3958e119"><a name="flow_ref_elements_screencmp_data_table__d3958e119"><!-- --></a>If you pause and then
                resume the flow, the flow retains user-specified values only in Checkbox, Checkbox
                Group, Currency, Long Text Area, Multi-Select Picklist, Number, Password,
                Picklist, Radio Buttons, and Text components.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Display and Layout Considerations

- The Data Table flow screen component isn’t compatible with mobile devices.
- If you choose to wrap the text in a Data Table, make sure that the text doesn’t overflow when you test your flow. Wrapped text can overflow when a Data Table is compressed on a screen, for example, when it’s in one of multiple columns.
- The Data Table component displays dates and times in International Components for Unicode (ICU) formats.
- The Data Table component doesn’t translate picklist field values. Picklist values appear in the language in which they’re stored, regardless of the user’s language.
- Column headers use the translated label of the source field. If you select **Custom column label**, the header is plain text and isn’t translated. To display multilingual custom column header labels in the Data Table component, use the `$Label` global variable to specify custom labels. For more information about creating and translating custom labels, see [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US).
- If you have a flow open that has a Data Table component, and you update your user settings time zone on another page, refresh the flow page to show the updated date and time fields in the Data Table component.

## Search, Sort, and Selection Considerations

- If you apply a filter after loading your initial records, the table shows only the new results and no longer includes the initial records.
- You can’t search the Time field.
- With column sorting, sorting doesn’t impact the first selected row and the selected rows.
- If you use the row selection of another Data Table component, note that Salesforce doesn’t support row selections that have duplicate record variables without record IDs.

## Data and Formula Field Considerations

- If a Data Table includes a formula field and records or updates to records that haven’t been committed to the database, the table doesn’t evaluate the formula properly.
    
    For records that don’t exist in the database, update the value of the formula field with an assignment using a static value or Formula resource. Doing so doesn’t affect any subsequent Create or Update operations in the flow.
    
    For existing records that have been updated, use an invocable action to reevaluate the formula, or use the IN operator to refresh the records and formula field values.
- The Subject field on Task and Event records isn’t supported.
- In multi-currency orgs, the Data Table component doesn’t support records that are in a different currency from the user’s personal currency.
- Data Table selections at run time are subject to the client payload data limit described in [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_actions_call.htm). If you exceed this limit, the flow returns a generic error message. For example, if you include file data that exceeds the limit, the flow generates an error. We recommend avoiding fields like the VersionData field of ContentVersion records in your source collection.

## Data Table Limits

- The maximum height of a Data Table is 400 pixels.
- A Data Table can show up to 1,500 records. However, your search is performed on the entire dataset.
- You can select up to 200 records in a Data Table.

## Packaging Considerations

- If you package a flow that has a Data Table component, the fields used in the Data Table aren’t automatically added to the package. If you use a field in the Data Table component, you must manually add it to the package.

## Behavior by API Version

- Starting in API version 65.0, field name changes are automatically updated in Data Table components. For flows running in API versions before 65.0, if you rename a field in Object Manager that’s mapped to a column in a Data Table, Salesforce doesn’t update the column name. To see the new name in the Data Table, remove the column and then add it again.
- Starting in API version 65.0, you can no longer delete a field referenced in a Data Table component. For flows running in an API version before 65.0, you can delete a custom field that a Data Table component uses, but you must also remove the field from the Data Table component.
- Starting in API version 65.0, namespaces are automatically updated in Data Table components. For flows running in an API version before 65.0, you must add the namespace to the associated column fields in the Data Table manually. This namespace requirement applies when a Data Table component uses a custom object or custom field in an org without a namespace, and you later add a namespace to the org.

#### See Also

- [Use Multilingual Labels in Data Table Column Headers](https://help.salesforce.com/s/articleView?id=platform.flow_translate_use_multilingual_labels_in_data_table_column_headers.htm&release=264.0.0&type=5 "Add your translated column headers to the Data Table component using custom labels.")
- [Data Safety When Running Screen and Autolaunched Flows in System Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&release=264.0.0&type=5 "Screen flows and autolaunched flows without triggers can expose more data than intended. This potential issue primarily affects Experience Cloud sites accessed by external users. Configure proper user permissions for field-level and record-level security instead of running flows in system context. When system context is necessary, use only the minimum fields and records required.")