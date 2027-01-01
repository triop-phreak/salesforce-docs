---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1478b712f695283b73997974674b5a3d0ac635f3db209306e38b81c6ca92d8c8
title: Try-Catch Block Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_try_catch_block_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_try_catch_block_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874fb22685ca88688448df9086a879c4d1cb37d5a6627db0e19e7bebb64344af
description: For the managed package runtime, these properties are unique to or function in a unique manner in Try-Catch Blocks. A Try-Catch Block lets you "try" running the steps inside it and then "catch" the error if a step fails.
products:
  - Omnistudio
release: "264"
---
# Try-Catch Block Properties (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Try-Catch Blocks. A Try-Catch Block lets you "try" running the steps inside it and then "catch" the error if a step fails.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166222e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166222e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e46 ">
            <p style="margin-bottom:0;">Fail on Block Error</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e52 ">
            <p style="margin-bottom:0;">Specifies that if the Try-Catch Block fails, the entire Integration Procedure fails.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e46 ">
            <p style="margin-bottom:0;">Failure Response</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e52 ">
            <p>A response to return if the Try-Catch Block fails. The value can be a formula.</p>
            <p style="margin-bottom:0;">A Try-Catch Block can have both a Failure Response and a Custom Failure Response.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e46 ">
            <p style="margin-bottom:0;">Custom Failure Response</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d166222e52 ">
            <p style="margin-bottom:0;">A Remote Class and Remote Method of an Apex class to execute if the Try-Catch Block fails. The Apex class must implement&nbsp;VlocityOpenInterface.</p>
          </td>

        </tr>
      </tbody>
    </table>