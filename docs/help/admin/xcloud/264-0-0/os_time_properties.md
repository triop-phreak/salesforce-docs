---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2177fc20cce58cfaa4cf8af5762a96dd7827d0edb04db6aef04bbcec8d9a0911
title: Time Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_time_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_time_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fa67aa04390b4f2a044fb28e131a29797e7310906488b820bc8eff55587e1ab
description: For the managed package runtime, time properties are configurable from the Properties panel when you select a Time element. With the Time element, enable users to select a time from a dropdown list in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Time Properties (Managed Package)

For the managed package runtime, time properties are configurable from the Properties panel when you select a Time element. With the Time element, enable users to select a time from a dropdown list in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121193e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121193e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Data Type</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">Specifies how to display the time in the Data JSON. If set to <strong class="uicontrol">String</strong>, the <strong class="uicontrol">Model Time Format</strong> is applied. <strong class="uicontrol">String</strong> is the default data type. If set to <strong class="uicontrol">Date</strong>, the time is encoded as an ISO 8601 time.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Maximum Time</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">The latest time the user can select. The format entered must be the same as in the <strong class="uicontrol">Time Format</strong> field. For example, to set the maximum time to 8pm, if the <strong class="uicontrol">Time Format</strong> is <kbd>hh:mm a</kbd>, you must enter <kbd>08:00 pm</kbd>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Minimum Time</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">The earliest time the user can select. The format entered must be the same as in the <strong class="uicontrol">Time Format</strong> field. For example, to set the minimum time to midnight, if the <strong class="uicontrol">Time Format</strong> is <kbd>hh:mm a</kbd>, you must enter <kbd>12:00 am</kbd>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Model Time Format</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">Specifies how the time is formatted in the Data JSON when <strong class="uicontrol">Data Type</strong> is set to <strong class="uicontrol">String</strong>. The default format is <kbd>HH:mm:ss.sss'Z'</kbd>. For more format options, visit https://day.js.org/docs/en/parse/string-format.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Time Format</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">Specifies the format to display the time. Enter <kbd>h</kbd> or <kbd>hh</kbd> for <kbd>hour</kbd>, <kbd>m</kbd> or <kbd>mm</kbd> for minute, <kbd>s</kbd> or <kbd>ss</kbd> for seconds, and <kbd>a</kbd> for am/pm. A single letter, such as <kbd>h</kbd> or <kbd>m</kbd>, has no leading zero. Remove the <kbd>a</kbd> to display 24 hour time. For more format options, visit https://day.js.org/docs/en/parse/string-format.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Time Interval</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121193e52 ">
            <p style="margin-bottom:0;">Specifies the intervals within an hour the user can select from the time dropdown. For example, enter <kbd>15</kbd> for 15 minute periods within the hour such as 12:00, 12:15, 12:30, 12:45, and so on.</p>
          </td>

        </tr>
      </tbody>
    </table>