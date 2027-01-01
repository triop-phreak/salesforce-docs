---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa9fdbdce5416f54ab205d95cfd0751b4cbbb82ee9b818b66e687fed77dfd121
title: Omnistudio Data Mapper Extract Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_extract_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da2a703ac10d58416d856eeebfa7e3fe1ef04f6c182e34b15e5e7a63b7f8622a
description: For the managed package runtime, these properties are unique to or function in a unique manner in Data Mapper Extract Actions. The Data Mapper Extract Action calls the specified Data Mapper Extract to read data from Salesforce and returns it to the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Extract Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Data Mapper Extract Actions. The Data Mapper Extract Action calls the specified Data Mapper Extract to read data from Salesforce and returns it to the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223474e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d223474e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e46 ">
            <p style="margin-bottom:0;">Data Mapper Interface</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e52 ">
            <p style="margin-bottom:0;">Name of Data Mapper Extract to run</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e46 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e52 ">
            <p style="margin-bottom:0;">Name of data JSON node containing value to filter on</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e46 ">
            <p style="margin-bottom:0;">Data Mapper Input Parameters: Filter Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e52 ">
            <p style="margin-bottom:0;">Value to match to qualify as an input parameter</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e46 ">
            <p style="margin-bottom:0;">Ignore Cache</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d223474e52 ">
            <p style="margin-bottom:0;">Disables caching in the Data Mapper Extract.</p>
          </td>

        </tr>
      </tbody>
    </table>