---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d6103f2a66f7581a56a30733874781209dd9bfaa6cb82de1c6663da422104df
title: Input Field Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_data_form_field_props.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_field_props.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82c8ca652abfdf8a09fc88ac817cde030b49e1121efc54119d24022762d231d5
description: When adding or editing input fields on a form or page, use the options in the Field Properties section of the Properties pane to control how the selected input field functions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Input Field Properties

When adding or editing input fields on a form or page, use the options in the Field Properties section of the Properties pane to control how the selected input field functions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200756e74">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200756e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Label Name</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">The external name of the field. This is displayed as the field
              name on the form or page.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Default Value</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 "><a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_data_fields_value.htm&amp;release=264.0.0&amp;type=5" title="You can set the default value of an input field that you add to a form or page. This automatically populates the input field with the value you specify when the page loads.">Sets the field's default value</a>. This
              automatically populates the field with the value you specify when
              the page loads.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Required Field</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">
              <p>When selected, makes the field mandatory, so the user can't
                submit a record without entering a value. A red asterisk (*) is
                displayed beside the field to indicate that it's required.</p>
              <p style="margin-bottom:0;"><span id="siteforce_data_form_field_props__siteforceRequiredField"><a name="siteforce_data_form_field_props__siteforceRequiredField"><!-- --></a>You can't change the Required
                  Field setting for any fields that are required by the object
                  the form is connected to.</span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Hidden Field</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">When selected, hides the field from the form or page. For
              example, you may want to hide a required field from your site
              visitors, or set the default value for a field that you don't want
              users to see or edit. When you hide a field on the page canvas, you
              can still access it from the Page Structure pane.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Date/Time Selector</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">Applies to the Date/Time field only. Sets whether users can
              select the date and time using a popup calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Picklist Values</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">
              <p>Applies to Picklist and Multi-select Picklist fields only, and
                only when added directly to the page. Sets the list of items to
                display in the picklist. (You can't modify the picklist items if the
                field is connected to an object.)</p>
              <p>Each picklist item consists of a
                Label and a Value field. The Label field is displayed in the
                picklist, whereas the Value field is an internal value. In most
                situations, you can use the same value in both fields, unless
                you want to submit a different value than the one displayed to
                the user.</p>
              <p style="margin-bottom:0;">Click <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_add.png" alt="Add"></span> to
                enter values for the Label and Value fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e74 ">
              <samp class="parmname">Rows</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d200756e77 ">Applies to Rich Text Area and Text Area fields only. Sets the
              number of rows of text to display.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Input Field Types](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_field_types.htm&release=264.0.0&type=5 "When adding input fields to a form or page, the following field types are available. However, if the object connected to a form doesn't contain a particular field type, you can't add that input field type to the form.")
- [Add Input Fields to Forms or Pages](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_fields.htm&release=264.0.0&type=5 "Add additional input fields to an existing form. Each input field binds to a field in the object the form is connected to. Add input fields directly to a page, panel, data repeater, or data table to build your own custom features using")
- [Editing Input Fields in a Form](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_fields_edit.htm&release=264.0.0&type=5 "After you've added a form to the page, you can edit and reorder its fields.")