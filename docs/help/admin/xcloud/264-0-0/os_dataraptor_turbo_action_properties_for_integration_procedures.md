---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57f1231c2ca2404a8ca9c5eb25f4e7c95f79d074815e3a005da416d73d7534dc
title: Omnistudio Data Mapper Turbo Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_turbo_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67f974631ef8a21843506b53421afa3ef2e5ac0e18a0766abd682ace25e9f950
description: For the managed package runtime, these properties are unique to or function in a unique manner in Data Mapper Extract Actions. A Data Mapper Turbo Action calls the specified Data Mapper Turbo Extract to read data from Salesforce and returns it to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Turbo Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Data Mapper Extract Actions. A Data Mapper Turbo Action calls the specified Data Mapper Turbo Extract to read data from Salesforce and returns it to the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304498e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304498e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e46 ">
            <p style="margin-bottom:0;">Data Mapper Interface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e52 ">
            <p style="margin-bottom:0;">Name of Data Mapper Turbo Extract to run</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e46 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e52 ">
            <p style="margin-bottom:0;">Name of data JSON node containing value to filter on</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e46 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Filter Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e52 ">
            <p style="margin-bottom:0;">Value to match to qualify as an input parameter</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e46 ">
            <p style="margin-bottom:0;">Ignore Cache</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304498e52 ">
            <p style="margin-bottom:0;">Disables caching in the Data Mapper Turbo Extract.</p>
          </td>

        </tr>
      </tbody>
    </table>