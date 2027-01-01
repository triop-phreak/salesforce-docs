---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bd2b8165c7705320500be65a0e7459095b9b42165df3d481646422f0e42ae32
title: Custom Field Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_field_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_field_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03a73e0824b25558258084c7b6d0ab1392563ce1aedd4b44b4a2493bb4acda60
description: Salesforce supports various field types, allowing you to select the right one for your data. You can also convert an existing field to a different data type if needed.. When you have data that doesn’t match any of the standard fields, your admin can create a custom field for that data. For example, create a Middle Name field for contacts to capture additional information.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Field Types

Salesforce supports various field types, allowing you to select the right one for your data. You can also convert an existing field to a different data type if needed.. When you have data that doesn’t match any of the standard fields, your admin can create a custom field for that data. For example, create a Middle Name field for contacts to capture additional information.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

The first step in creating a custom field is to choose the type of the field. This table includes a description of each custom field type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93429e47">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93429e50">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users enter a street, city, state or province, zip or postal code, and
              country, or to search for an address with an external tool. When a user selects an
              address using the tool, the street, city, state or province, zip or postal code, and
              country are populated.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Auto Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 "><span id="custom_field_types__field_autonumber_desc"><a name="custom_field_types__field_autonumber_desc"><!-- --></a>Automatically assigns a unique number to each
                record. The maximum length of any auto-number field is 30 characters, 20 of which
                are reserved for prefix or suffix text.</span> Not available for external objects.
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Checkbox</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users check a box, indicating a true or false attribute of a record. When
              using a checkbox field for a report or list view filter, use “True” for checked
              values and “False” for unchecked values. The Data Import Wizard and the weekly
              export tool use “1” for checked values and “0” for unchecked values.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter a currency amount. The system automatically formats the field
                as a currency amount. This formatting is useful if you export data to a spreadsheet
                application. Not available for external objects.</p>
              <p>The way Salesforce rounds a
                currency custom field value depends on the number of decimal places (number of
                digits to the right of the decimal point) defined for the field.</p>
              <ul>
                <li>If the number of decimal places is zero (no decimal values) so that the field
                  can contain only whole numbers with no digits to the right of the decimal point,
                  Salesforce uses truncation rounding. All numbers to the right of the decimal
                  point are removed.<ul>
                    <li>23.5 becomes 23</li>

                    <li>-23.5 becomes -23</li>

                    <li>-23.9999999 becomes -23</li>

                  </ul>
                </li>

                <li>If the number of decimal places is 1 or greater (1 or more decimal values),
                  Salesforce uses half-away-from-zero rounding.<ul>
                    <li>If the custom field is defined with 1 decimal place:<ul>
                        <li>-13.55 becomes -13.6</li>

                        <li>23.44 becomes 23.4</li>

                        <li>36.77 becomes 36.8</li>

                      </ul>
                    </li>

                    <li>If the custom field is defined with 4 decimal places:<ul>
                        <li>-14.55555 becomes -14.5556</li>

                        <li>27.59994 becomes 27.5999</li>

                      </ul>
                    </li>

                  </ul>
                </li>

              </ul>
              <p style="margin-bottom:0;">Values lose precision after 15 decimal places.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users enter a date or pick a date from a popup calendar. In reports, you
              can limit the data by specific dates using any custom date field.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Date/Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users enter a date or pick a date from a popup calendar and enter a time
              of day. There are visual and behavioral differences for Date/Time fields in
              Lightning Experience and Salesforce Classic. In Lightning Experience, the date and
              time fields are separate, and the initial time is set to 12:00 PM when you select a
              date in the calendar. In Salesforce Classic, the date/time field is a single field.
              You can set the field to the current date and time by clicking the date and time
              link next to the field. The time of day includes AM or PM notation. In reports, you
              can limit the data by specific dates and times using any custom date field.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 "><span id="custom_field_types__multiple_email_fields"><a name="custom_field_types__multiple_email_fields"><!-- --></a>Email</span></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter an email address of up to 80 characters, which is validated to
                ensure proper format. If this field is specified for contacts or leads, users can
                choose the address when clicking <strong class="uicontrol">Send an Email</strong>. </p>
              <p>You can't
                use custom email addresses for mass emails or list emails.</p>
              <p>Emails sent to a
                record's custom email address fields aren't logged against that record.</p>
              <p style="margin-bottom:0;">This
                field can be encrypted using Shield Platform Encryption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">External Lookup Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">When you create an external lookup relationship field, the standard External ID
              field on the parent external object is matched against the values of the child’s
              external lookup relationship field. External object field values come from an
              external data source. </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Formula</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p><span id="custom_field_types__field_formula_desc"><a name="custom_field_types__field_formula_desc"><!-- --></a>Lets users automatically calculate values based on
                  other values or fields such as merge fields.</span> Not available for external
                objects. </p>
              <p style="margin-bottom:0;">Salesforce uses the round half up tie-breaking rule for numbers in
                formula fields. For example, 12.345 becomes 12.35 and −12.345 becomes
                −12.35.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Geolocation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users specify a location by its latitude and longitude. Geolocation is a
              compound field that counts toward your org’s limits as three custom fields: one for
              latitude, one for longitude, and one for internal use. Not available for external
              objects.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Hierarchical Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Creates a hierarchical lookup relationship between users. Lets users use a
              lookup field to associate one user with another that doesn’t directly or indirectly
              refers to itself. For example, you can create a custom hierarchical relationship
              field to store each user's direct manager.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Indirect Lookup Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">An indirect lookup relationship links a child external object to a parent
              standard or custom object. When you create an indirect lookup relationship field on
              an external object, you specify the parent object field and the child object field
              to match and associate records in the relationship. Specifically, you select a
              custom unique, external ID field on the parent object to match against the child’s
              indirect lookup relationship field. The child lookup field’s value comes from an
              external data source. </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Lookup Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Creates a relationship between two records so you can associate them with each
                other. For example, opportunities have a lookup relationship with cases that lets
                you associate a particular case with an opportunity.</p>
              <ul>
                <li>On a standard or custom object, a lookup relationship creates a field that
                  allows users to click a lookup icon and select another record from a
                  window.</li>

                <li>On an external object, the lookup relationship field references 18-character
                  Salesforce IDs that are stored in an external data source. Those IDs are matched
                  against the parent object to determine which records are related to each
                  other.</li>

              </ul>
              <p>On the parent record, you can display a related list to show all the records that
                are linked to it. You can create lookup relationship fields that link to users,
                standard objects, or custom objects. If a lookup field references a record that
                has been deleted, Salesforce clears the value of the lookup field by default.
                Alternatively, you can choose to prevent records from being deleted if they’re in
                a lookup relationship.</p>
              <p>Lookup relationship fields aren’t available in Personal Edition.</p>
              <p style="margin-bottom:0;">Lookup relationship fields to campaign members aren’t available; however, lookup
                relationship fields from campaign members to standard or custom objects are
                available.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Master-Detail Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Creates a relationship between records where the main record controls certain
                behaviors of the detail record such as record deletion and security. </p>
              <p>Not
                available for standard objects or external objects, although you can create a
                master-detail relationship field on a custom object that links to a standard
                object.</p>
              <p style="margin-bottom:0;">Master-detail relationships can’t be used with campaign
                members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter any number. This number is treated as a real number and any
                leading zeros are removed. </p>
              <p id="custom_field_types__rounding_number"><a name="custom_field_types__rounding_number"><!-- --></a>Salesforce uses
                half-away-from-zero rounding for number fields. Examples:</p>
              <ul>
                <li>12.345 becomes 12.35</li>

                <li>-12.345 becomes -12.35</li>

                <li>-12.343 becomes -12.34</li>

                <li>-12.347 becomes -12.35</li>

                <li>13.5 becomes 14</li>

                <li>-13.5 becomes -14</li>

              </ul>
              <p>Salesforce rounds numbers referenced in merge fields according to the user’s
                locale, not the number of decimal spaces specified in the number field
                configuration.</p>
              <p>When you use Einstein Prediction Builder to build a
                prediction, a custom field is created for storing and displaying the prediction
                scores on records. Or, you can manually create a predictive custom field, enable
                it as an AI prediction field, and enter its name and label when building a
                prediction in Einstein Prediction Builder. For example, to display how likely a
                customer is to pay an invoice on time.</p>
              <p style="margin-bottom:0;">In Lightning Experience, custom
                objects can store more decimal places than you define. If you enter
                <kbd>90.678</kbd> on a field that accepts 2 decimal places, the
                number is displayed as 90.68 on the record form. When you inline edit, the field
                shows the original input, 90.678. Similarly, the value is stored as 90.678 in the
                database. In Salesforce Classic, the input <kbd>90.678</kbd> is saved
                as 90.68.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Percent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter a percentage number as a decimal—for example,
                <kbd>0.10</kbd>. The system automatically converts the decimal to a
                percentage—for example, <code>10%</code>
              </p>
              <p style="margin-bottom:0;">Values lose precision after 15
                decimal places. Also, if you enter a value with more than 15 decimal places and
                add a percent sign to the number, a runtime error occurs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Phone </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter any phone number. Character limit is 40. </p>
              <p>Salesforce
                automatically formats it as a phone number. </p>
              <p>If you use Salesforce CRM Call
                Center, custom phone fields are displayed with the <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/btn_dial_inline.gif" alt="Click-to-dial"></span> button, allowing click-to-dial functionality. Therefore, Salesforce
                recommends that you don’t use a custom phone field for fax numbers.</p>
              <p style="margin-bottom:0;">This
                field can be encrypted using Shield Platform Encryption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Picklist</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 "><span id="custom_field_types__field_picklist_desc"><a name="custom_field_types__field_picklist_desc"><!-- --></a>Lets users select a single value from a list that
                you define.</span> Available for external objects only with the cross-org adapter
              for Salesforce Connect.
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Picklist (Multi-select)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 "><span id="custom_field_types__field_picklistms_desc"><a name="custom_field_types__field_picklistms_desc"><!-- --></a>Lets users select more than one picklist value
                from a list that you define. These fields display each value separated by a
                semicolon.</span> Available for external objects only with the cross-org adapter for
              Salesforce Connect.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Roll-Up Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 "><span id="custom_field_types__field_rollupsumm_desc"><a name="custom_field_types__field_rollupsumm_desc"><!-- --></a>Automatically displays the record count of
                related records or calculates the sum, minimum, or maximum value of related
                records. The records must be directly related to the selected record and on the
                detail side of a custom master-detail relationship with the object that contains
                the roll-up summary field. For example, a custom field called “Total Number of
                Guests” displays the number of guest custom object records in the Guests related
                list.</span> Not available for external objects.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter any combination of letters, numbers, or symbols. You can set a
                maximum length, up to 255 characters. </p>
              <p style="margin-bottom:0;">This field can be encrypted using Shield
                Platform Encryption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Text (Encrypted)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p><span id="custom_field_types__field_textencrypted_desc"><a name="custom_field_types__field_textencrypted_desc"><!-- --></a>Lets users enter any combination of letters,
                  numbers, or symbols that are stored in encrypted form. You can set a maximum
                  length of up to 175 characters. Encrypted fields are encrypted with 128-bit master
                  keys and use the Advanced Encryption Standard (AES) algorithm. You can archive,
                  delete, and import your master encryption key. To enable master encryption key
                  management, contact Salesforce.</span> Not available for external objects. </p>
              <p style="margin-bottom:0;">This
                field can be encrypted using Classic Encryption. If your org uses Shield Platform
                Encryption, use <samp class="parmname">Text</samp> to create an encrypted text
                field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Text Area</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users enter up to 255 characters that display on separate lines similar to
              a <samp class="parmname">Description</samp> field.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Text Area (Long)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p><span id="custom_field_types__long_text_field_desc"><a name="custom_field_types__long_text_field_desc"><!-- --></a>Lets users enter up to 131,072 characters that
                  display on separate lines similar to a <samp class="parmname">Description</samp> field. You
                  can set the length of this field type to a lower limit, if desired. Any length
                  from 256 to 131,072 characters is allowed. The default is 32,768 characters. Every
                  time you press <samp class="parmname">Enter</samp> within a long text area field, a line
                  break, and a return character are added to the text. These two characters count
                  toward the 131,072 character limit. This data type isn’t available for activities
                  or products on opportunities.</span> The first 999 characters in a standard rich
                text area or a long text area are displayed in a report. For custom fields, only the
                first 255 characters are displayed. If you download the report as <strong class="uicontrol">Details
                  Only</strong>, the entire field is available.</p>
              <p style="margin-bottom:0;">This field can be encrypted
                using Shield Platform Encryption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Text Area (Rich)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 "><span id="custom_field_types__rtaFieldDescription"><a name="custom_field_types__rtaFieldDescription"><!-- --></a>With the use of a toolbar, users can format the
                field content and add images and hyperlinks. The toolbar allows the user to undo,
                redo, bold, italicize, underline, strike-out, add a hyperlink, upload or link to
                an image, modify alignment, add a numbered or non-numbered list, indent, and
                outdent. The maximum field size is 131,072 characters, inclusive of all the
                formatting and HTML tags. The first 999 characters in a standard rich text area or
                a long text area are displayed in a report. For custom fields, only the first 255
                characters are displayed. If you download the report as <strong class="uicontrol">Details
                  Only</strong>, the entire field is available. The maximum size for uploaded
                images is 1 MB. Only <samp class="filepath">gif</samp>, <samp class="filepath">jpeg</samp>, and
                <samp class="filepath">png</samp> file types are supported.</span> Not available for
              external objects. There are visual and formatting differences for rich text areas in
              Lightning Experience and the Salesforce mobile app, compared to Salesforce
              Classic.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">Lets users enter a time of day, including hours, minutes, seconds, and
              milliseconds. The time displays in a 12-hour notation with AM or PM. The displayed
              time depends on the Locale setting on the Company Information page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e47 ">URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93429e50 ">
              <p>Lets users enter up to 255 characters of any valid website address. Only the
                first 50 characters are displayed on the record detail pages. When a user clicks the
                field in Salesforce Classic, the URL opens in a separate browser window. In
                Lightning Experience, internal URLs open in the same window and external URLs open
                in a separate browser window. In Salesforce console apps, the URL opens in a new
                workspace tab. In Lightning console apps, internal URLs open in a new workspace tab
                and external URLs open in a separate browser window.</p>
              <p>When opening an external URL,
                a message asks for the user’s permission. To prevent the window from displaying
                every time you open an external URL, disable your browser’s popup
                blocker.</p>
              <p style="margin-bottom:0;">This field can be encrypted using Shield Platform
                Encryption.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Custom Field Attributes](https://help.salesforce.com/s/articleView?id=platform.custom_field_attributes.htm&release=264.0.0&type=5 "A custom field has different attributes depending on its field type.")
- [Considerations for AI Prediction Fields](https://help.salesforce.com/s/articleView?id=platform.custom_field_set_prediction_ai.htm&release=264.0.0&type=5 "When you use Einstein Prediction Builder to build a prediction, a custom field is created for storing and displaying the prediction scores on records. Or, you can create a predictive custom field manually, and enter its name and label when building a prediction in Einstein Prediction Builder.")
- [Einstein Prediction Builder Editions and Permissions](https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder.htm&type=5&language=en_US)