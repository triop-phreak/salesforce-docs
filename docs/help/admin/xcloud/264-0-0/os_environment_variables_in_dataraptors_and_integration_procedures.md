---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 178efc901b3da113d537cbfd622f5f61f5d5a7c6af528883fc98b0966f9dc0f6
title: Environment Variables in Omnistudio Data Mappers and Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_environment_variables_in_dataraptors_and_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_environment_variables_in_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e4f54b0ae5c8d99447312a75d2ad3f4fd845c19c20185d9a6ce46540bbc74eb
description: For the managed package runtime, you can use environment variables to define Default Values and Filter Values, and in Formulas.
products:
  - Omnistudio
release: "264"
---
# Environment Variables in Omnistudio Data Mappers and Integration Procedures (Managed Package)

For the managed package runtime, you can use environment variables to define Default Values and Filter Values, and in Formulas.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, the filter `$Vlocity.N_DAYS_AGO:30` extracts the Cases created in the last 30 days.

If you’re using an environment variable as a Filter value, you must double-quote it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73249e56">
              <p style="margin-bottom:0;">Environment Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73249e62">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.TODAY</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Today’s date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.TOMORROW</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Tomorrow’s date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.NOW</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Current date and time. $Vlocity.NOW applies the user or org time zone,
                while the NOW() function applies UTC time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.N_DAYS_FROM_NOW:{N}</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">The date the specified number of days from now</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.N_DAYS_AGO:{N}</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">The date the specified number of days ago</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.NULL</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Null</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.StandardPricebookId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Id of the standard price book</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.DocumentsFolderId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Documents folder Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.true or $Vlocity.TRUE</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Boolean TRUE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.false or $Vlocity.FALSE</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Boolean FALSE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.UserId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Current user Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.Percent</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Percent character. Useful for escaping % characters in URLs and text
                field values in Omniscripts, Integration Procedures, and Data Mappers so
                they aren't mistaken for <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_access_integration_procedure_data_json_with_merge_fields.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, enable Integration Procedure elements and element properties to access data JSON using merge fields. A merge field is a variable that references the value of a JSON node. For example, if a JSON node is&nbsp;&quot;FirstName&quot;: &quot;John&quot;, then the merge field&nbsp;%FirstName%&nbsp;returns&nbsp;John.">merge field</a>
                syntax.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.CpuTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Apex CPU value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.DMLStatementsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Number of Data Manipulation Language statements</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.DMLRowsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Number of Data Manipulation Language rows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.HeapSizeTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Heap size value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.QueriesTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Number of queries run</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.QueryRowsTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Number of query rows fetched</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Environment Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e56 ">
              <p style="margin-bottom:0;">$Vlocity.SoslQueriesTotal</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e62 ">
              <p style="margin-bottom:0;">Number of SOSL queries run</p>
            </td>

          </tr>
        </tbody>
      </table>