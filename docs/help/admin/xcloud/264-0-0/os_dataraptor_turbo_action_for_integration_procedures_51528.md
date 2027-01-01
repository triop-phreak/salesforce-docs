---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef2c0d4ed8daed7264b965918118610c32a1a039a502adbc72e321c0a5dfb28
title: Omnistudio Data Mapper Turbo Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_turbo_action_for_integration_procedures_51528.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action_for_integration_procedures_51528.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8bf8090a6d8949b6a19ef128280abcc53ed12a19da1c3449336b5e4b04880df
description: A Data Mapper Turbo Action calls the specified Data Mapper Turbo Extract to read data from Salesforce and returns it to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Turbo Action for Integration Procedures

A Data Mapper Turbo Action calls the specified Data Mapper Turbo Extract to read data from Salesforce and returns it to the Integration Procedure.

The Data Mapper Turbo Action is exactly the same as the Data Mapper Extract Action in how it works. The only difference is the type of Data Mappers the Data Mapper Interface property lists. For Integration Procedure examples that include at least one Data Mapper Extract Action, see [Work with Data and Lists](https://help.salesforce.com/s/articleView?id=xcloud.os_ips_work_with_data_and_lists.htm&release=264.0.0&type=5 "Use Integration Procedures to read, write, and transform complex, hierarchical data from Salesforce objects and other sources. Use actions to work with data, and blocks to process it.") and [Handle Errors by Using a Try-Catch Block](https://help.salesforce.com/s/articleView?id=xcloud.os_handle_errors_using_try_catch_blocks_49845.htm&release=264.0.0&type=5 "Handle errors in Integration Procedures by using Try-Catch Blocks. A Try-Catch Block lets you \"try\" running the steps inside it and then \"catch\" the error if a step fails.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48508e51">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48508e57">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e51 "><a name="os_dataraptor_turbo_action_for_integration_procedures_51528__ul_a45_1wk_gcc"><!-- --></a>
            <ul id="os_dataraptor_turbo_action_for_integration_procedures_51528__ul_a45_1wk_gcc">
              <li>Data Mapper Name</li>

              <li>Data Mapper Interface (If you’re using the designer on a managed
                package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e57 ">
            <p style="margin-bottom:0;">Name of Data Mapper Turbo Extract</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e51 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e57 ">
            <p style="margin-bottom:0;">Name of data JSON node containing value to filter on</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e51 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Filter Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e57 ">
            <p style="margin-bottom:0;">Value to match to qualify as an input parameter</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e51 ">
            <p style="margin-bottom:0;">Ignore Cache</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48508e57 ">
            <p style="margin-bottom:0;">Disables caching in the Data Mapper Turbo Extract.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&release=264.0.0&type=5 "Use Omnistudio Data Mappers to declaratively retrieve, write, and modify data between Salesforce and other Omnistudio components. While you can process data with custom code (such as Apex classes), Omnistudio Data Mappers are faster to build, easier to update, and simpler to manage. They’re also reusable, helping you to move solutions quickly from development to production.")