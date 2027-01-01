---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27cbb14d096aa272937b81d5107fc0a1773be8ca097476a7d06a19654964f4c1
title: Input Field Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_data_form_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bc469a293c879b6e3eb014f305553ec1359633943798c0b2a47e98abf325bab
description: When adding input fields to a form or page, the following field types are available. However, if the object connected to a form doesn't contain a particular field type, you can't add that input field type to the form.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Input Field Types

When adding input fields to a form or page, the following field types are available. However, if the object connected to a form doesn't contain a particular field type, you can't add that input field type to the form.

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

 
| Page Element | Description |
| --- | --- |
| Checkbox | Lets users set a true (selected) or false (deselected) value on a form or page. |
| Currency | Lets users enter a currency amount on a form or page. |
| Date | Lets users enter a date on a form or page. If the field's Date/Time Selector property is set to Popup Calendar, the user can pick the date from a popup calendar. |
| Date/Time | Lets users enter a date and time on a form or page. If the field's Date/Time Selector property is set to Popup Calendar, the user can pick the values from a popup calendar. |
| Email | Lets users enter a valid email address on a form or page. |
| Multi-Select Picklist | Lets users select one or more values from a list on a form or page. |
| Number | Lets users enter a whole number on a form or page. |
| Percent | Lets users enter a percent amount on a form or page. |
| Phone | Lets users enter a phone number on a form or page. |
| Picklist | Lets users select a value from a list on a form or page. |
| Rich Text Area | Lets users enter up to 32,768 characters on a form or page. Supports any combination of letters, numbers, or symbols. Users can format the text, and add images and hyperlinks. A rich text area field can’t be used for image uploads in Site.com sites or Salesforce Sites due to security constraints. |
| Text | Lets users enter up to 255 characters (depending on the field limit in the Salesforce object) on a form or page. Supports any combination of letters, numbers, or symbols. |
| Text Area | Lets users enter up to 32,768 characters on a form or page, which display on separate lines. Supports any combination of letters, numbers, or symbols. |
| URL | Lets users enter a valid website address on a form or page. |

#### See Also

- [Add Input Fields to Forms or Pages](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_fields.htm&release=264.0.0&type=5 "Add additional input fields to an existing form. Each input field binds to a field in the object the form is connected to. Add input fields directly to a page, panel, data repeater, or data table to build your own custom features using")
- [Input Field Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form_field_props.htm&release=264.0.0&type=5 "When adding or editing input fields on a form or page, use the options in the Field Properties section of the Properties pane to control how the selected input field functions.")
- [Adding a Form to the Page](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_form.htm&release=264.0.0&type=5 "Use forms to collect data from your site visitors and submit the data to standard or custom Salesforce objects. Create web-to-lead forms, capture customer details, or gather feedback on your products or services.")