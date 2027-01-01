---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 345fa33fa16d25207cd2c06421c428855517e6b95c681473079d08aa5902a7b0
title: Environment Variables in Omnistudio Data Mappers and Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_environment_variables_in_dataraptors_and_integration_procedures_47878.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_environment_variables_in_dataraptors_and_integration_procedures_47878.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f10aed8ee31129a0248ef8c5ad35cf4042ee2274f79dfbe376fab6ef145d9f
description: You can use environment variables to define Default Values and Filter Values, and in Formulas.
products:
  - Omnistudio
release: "264"
---
# Environment Variables in Omnistudio Data Mappers and Integration Procedures

You can use environment variables to define Default Values and Filter Values, and in Formulas.

For example, the filter `$Vlocity.N_DAYS_AGO:30` extracts the cases created in the last 30 days.

If you’re using an environment variable as a Filter value, you must double-quote it. These variables are case-sensitive.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64879e49">
              <p style="margin-bottom:0;">Environment Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64879e55">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.TODAY</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Today’s date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.TOMORROW</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Tomorrow’s date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.NOW</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Current date and time. $Vlocity.NOW applies to the user or org time zone,
                while the NOW() function applies UTC time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.N_DAYS_FROM_NOW:{N}</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Specify the number of days from now</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.N_DAYS_AGO:{N}</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Specify the number of days ago</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.NULL</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Null</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.StandardPricebookId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">ID of the standard price book</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.DocumentsFolderId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Documents folder ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.true or $Vlocity.TRUE</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Boolean TRUE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.false or $Vlocity.FALSE</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Boolean FALSE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.UserId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Current user ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.Percent</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Percent character. Useful for escaping % characters in
                URLs and text field values in Omniscripts, Integration Procedures, and
                Data Mappers so they aren't mistaken for <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_access_integration_procedure_data_json_with_merge_fields_48435.htm&amp;release=264.0.0&amp;type=5" title="Enable Integration Procedure elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is&nbsp;&quot;FirstName&quot;: &quot;John&quot;, then the merge field&nbsp;%FirstName%&nbsp;returns&nbsp;John.">merge field</a>
                syntax.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.CpuTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Apex CPU value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.DMLStatementsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Number of Data Manipulation Language statements</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.DMLRowsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Number of Data Manipulation Language rows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.HeapSizeTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Heap size value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.QueriesTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Number of queries run</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.QueryRowsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Number of query rows fetched</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">$Vlocity.SoslQueriesTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Number of SOSL queries run</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">User.userProfileName</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Get the current user’s profile name on Flexcard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e49 ">
              <p style="margin-bottom:0;">userProfile</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64879e55 ">
              <p style="margin-bottom:0;">Get the current user’s profile name on Omniscript</p>
            </td>

          </tr>
        </tbody>
      </table>