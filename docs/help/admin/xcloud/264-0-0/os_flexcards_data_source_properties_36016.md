---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d533af4aac9a31ba8afffe4c6a721ea9567e321fca0e02d42e44f6af8a6d63e5
title: Flexcards Data Source Common Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_data_source_properties_36016.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_data_source_properties_36016.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e38726143436152b5d04e39457e3b5414254d9afa932e0553ec2ce44fb90effd
description: Review the common properties available for any Flexcard data source.
products:
  - Omnistudio
release: "264"
---
# Flexcards Data Source Common Properties

Review the common properties available for any Flexcard data source.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102770e36">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102770e42">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Order By</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Order the records by a specified field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Reverse Order</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Reverse the order of the returned records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Fetch Timeout(ms)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Set a time that Omnistudio waits for the data source to return a
                response.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Refresh Interval(ms)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Set the frequency for checking data. At each refresh, if the data source
                records changed, the Flexcard and its child components reload.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Delay(ms)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">To prevent bundling this data source call with other server requests and
                to specify its priority, enter a delay time in milliseconds.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Key</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Enter the variable to pass. For example, pass the
                <kbd>AccountId</kbd> context ID.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Value</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Enter the value for the variable. For example, enter a merge field
                such as <kbd>{recordId}</kbd>, or a static value such as the
                alphanumeric account ID from the URL of an Account record
                page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Test Parameters</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">
              <p style="margin-bottom:0;">Add test variables that the query uses to get data to show when you
                preview the Flexcard.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e36 ">
              <p style="margin-bottom:0;">Result JSON Path</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102770e42 ">Specify a path to a specific node in the JSON-formatted response, such
              as <kbd>['Cases']</kbd>. If your entire JSON is an array, such
              as <kbd>[{ "Cases": [{...},{...}]}]</kbd>, enter the index with
              the path. For example, enter <kbd>[0]['Cases']</kbd>.</td>

          </tr>
        </tbody>
      </table>