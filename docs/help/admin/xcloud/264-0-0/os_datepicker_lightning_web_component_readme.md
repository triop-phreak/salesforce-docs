---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a195aed86c0edfdaea5e3579166c6bb24388cc64a0b9d1ff4d61ea26b51fabf6
title: DatePicker Lightning Web Component ReadMe (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_datepicker_lightning_web_component_readme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_datepicker_lightning_web_component_readme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed9b6d8c3d28bd4b1776a003f909b7de86db32e996a3aabc9e301f29db8f427d
description: For the managed package runtime, this page contains a DatePicker LWC ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# DatePicker Lightning Web Component ReadMe (Managed Package)

For the managed package runtime, this page contains a DatePicker LWC ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Spring '20

The _DatePicker Lightning Web Component_ is a date input element with a graphical user interface (GUI) widget that enables the user to select a date from a calendar. The _DatePicker LWC_ supports custom labels.

## Available c-date-picker Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e74">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e80">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e86">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e92">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e98">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a visible name for the rendered date picker.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">placeholder</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds placeholder text in the input field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">error</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds text for an error message.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a name for the date picker.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">mask</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">&nbsp;</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">To define how a user must write an input value, set this attribute. (For example, "$###,###.000" , "##’##")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets the input format for the selected date. View format options <a href="https://date-fns.org/v2.0.0-alpha.37/docs/format" target="_blank">here</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">locale-format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets the locale. See Dayjs locales <a href="https://day.js.org/docs/en/i18n/i18n" target="_blank">here</a>. Refer to the custom label cmpDayJsLocaleFormats</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">output-format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">(Default: YYYY-MM-DD)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets the format of the output, when output-type is string. View format options <a href="https://date-fns.org/v2.0.0-alpha.37/docs/format" target="_blank">here</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">min</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets a minimum date. User defined value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">max</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets a maximum date. User defined value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">position</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">left, right (Default: left)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Specifies where the component displays in relation to the input field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">required</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">To make this component required, set to true. Adds an asterisk next to the label.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">disabled</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">To disable this component, set to true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">readonly</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">To make this component read only, set to true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Specifies which theme to use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">output-type</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">
              <p style="margin-bottom:0;">string, date (Default: string)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Sets the type of output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">value</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Specifies the value of the datePicker element.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">display-value</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Read-only property that displays the formatted property value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">locale-format-invalid-error</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Specifies the error message displayed when locale format is invalid.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">select-date-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a title describing the instructions for the date picker.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">prev-month-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a title for the prev month icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">next-month-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a title for the next month icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">required-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a title for the asterisk when required is true.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">pick-year-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a title for the year dropdown selector.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e74 ">
              <p style="margin-bottom:0;">today-label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e80 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e86 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e92 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e98 ">
              <p style="margin-bottom:0;">Adds a visible name for today.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example c-date-picker Component

```
<c-date-picker
  theme=""
  disabled="true"
  label="Disabled"
  name="date picker"
  value="date picker"
  hide-icon=false
></c-date-picker>
```

## Example Label Slot Usage

A named slot (name = label) is available in the event a user would like to dynamically insert markup next to the input's label.

```
<c-date-picker
  theme=""
  disabled="true"
  label="Disabled"
  name="date picker"
  value="date picker"
  hide-icon=false
>
  <span slot="label">Additional markup is inserted here</span>
</c-date-picker>
```

## Available Custom Labels

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e814">
              <p style="margin-bottom:0;">Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e820">
              <p style="margin-bottom:0;">ApiName</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e826">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Select Date</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpSelectDate</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible on mouse over of the calendar icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">This field value is missing.</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpFieldValueMissing</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Message to display when user leaves the date picker when the value is missing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Unable to render ${1} due to invalid localeFormat [${2}]. Please provide a valid localeFormat in the form of</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">localeFormatInvalidError</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible when a user enters an invalid locale format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Previous Month</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">prevMonthLabel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible on mouse over of the calendar's previous month icon. Default icon is a left arrow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Next Month</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">nextMonthLabel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible on mouse over of the calender's next month icon. Default icon is right arrow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">required</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">requiredLabel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible on mouse over of <code>*</code>next to the Date label.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Pick a year</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpPickYr</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Assistive text for the year dropdown on the calendar's header.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Today</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">todayLabel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text for the link to select today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Invalid Value.</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpInvalidValue</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible on input of an invalid value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Date is before the allowed range.</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpRangeUnderflow</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible when a user selects a date below the allowed range.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e814 ">
              <p style="margin-bottom:0;">Date is after the allowed range.</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e820 ">
              <p style="margin-bottom:0;">cmpRangeOverflow</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e826 ">
              <p style="margin-bottom:0;">Text visible when a user selects a date date after the allowed range.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Vlocity Insurance and Health Winter '20 and Vlocity CME Spring '20

The _DatePicker Lightning Web Component_ is a date input element with a graphical user interface (GUI) widget that enables the user to select a date from a calendar.

## Available c-date-picker Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1107">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1113">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1119">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1125">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1131">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68491e1138">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Adds a visible name for the rendered date picker.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">placeholder</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Adds placeholder text in the input field.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">error</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Adds text for an error message.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Adds a name for the date picker.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">mask</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">&nbsp;</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">To define how a user must write an input value, set this attribute. (For example, "$###,###.000" , "##’##")</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Sets the input format for the selected date. View format options <a href="https://date-fns.org/v2.0.0-alpha.37/docs/format" target="_blank">here</a>.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">output-format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">(Default: YYYY-MM-DD)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Sets the format of the output, when output-type is string. View format options <a href="https://date-fns.org/v2.0.0-alpha.37/docs/format" target="_blank">here</a>.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">min</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Sets a minimum date. User defined value.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">max</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Sets a maximum date. User defined value</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">position</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">left, right (Default: left)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Specifies where the component displays in relation to the input field.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">required</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">To make this component required, set to true. Adds an asterisk next to the label.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">disabled</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">To disable this component, set to true.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">readonly</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">To make this component read only, set to true.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Specifies which theme to use.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">output-type</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">string, date (Default: string)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Sets the type of output.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">value</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Specifies the value of the datePicker element.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">displayValue</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Getter only property, which displays as the formatted property value.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1107 ">
              <p style="margin-bottom:0;">hide-icon</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1113 ">
              <p style="margin-bottom:0;">true,false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1119 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1125 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1131 ">
              <p style="margin-bottom:0;">Specifies if date picker icon should be hidden</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d68491e1138 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Example c-date-picker Component

```
<c-date-picker
  theme=""
  disabled="true"
  label="Disabled"
  name="date picker"
  value="date picker"
  hide-icon=false
></c-date-picker>
```

## Vlocity Insurance and Health Summer '19 and Vlocity CME Fall '19

The _DatePicker Lightning Web Component_ is a date input element with a graphical user interface (GUI) widget that enables the user to select a date from a calendar.

## Available c-date-picker Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1731">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1737">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1743">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1749">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1755">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d68491e1762">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">label</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Adds a visible name for the rendered date picker.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">placeholder</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Adds placeholder text in the input field.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">error</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Adds text for an error message.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">name</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Adds a name for the date picker.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">mask</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">&nbsp;</td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">To define how a user must write an input value, set this attribute. (For example, `$,.000'' , ` ’'')</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Sets the input format for the selected date. View format options <a href="https://date-fns.org/v2.0.0-alpha.37/docs/format" target="_blank">here</a>.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">output-format</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">(Default: YYYY-MM-DD)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Sets the format of the output, when output-type is string. View format optionshttps://date-fns.org/v2.0.0-alpha.37/docs/format[here].</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">min</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Sets a minimum date. User defined value.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">max</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Sets a maximum date. User defined value</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">position</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">left, right (Default: left)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Specifies where the component displays in relation to the input field.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">required</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">To make this component required, set to true. Adds an asterisk next to the label.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">disabled</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">To disable this component, set to true.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">readonly</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">true, false (Default: false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">To make this component read only, set to true.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Specifies which theme to use.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">output-type</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">
              <p style="margin-bottom:0;">string, date (Default: string)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Sets the type of output.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1731 ">
              <p style="margin-bottom:0;">value</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1737 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1743 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1749 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1755 ">
              <p style="margin-bottom:0;">Specifies the value of the datePicker element.</p>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d68491e1762 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Example c-date-picker Component

```
<c-date-picker
  theme=""
  disabled="true"
  label="Disabled"
  name="date picker"
  value="date picker"
></c-date-picker>
```