---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fba876fe9d9af9c0835e90494ad5837f1d81479d3351cdad302d98729428a9d7
title: HTTP Action Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_http_action_properties_134968.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_http_action_properties_134968.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b838db4b81c7b9df4f83862f10a5f8c51226b6f5b4b69b60b971dce075c48dc4
description: For the managed package runtime, this page contains information on HTTP Action Properties.
products:
  - Omnistudio
release: "264"
---
# HTTP Action Properties (Managed Package)

For the managed package runtime, this page contains information on HTTP Action Properties.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77978e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77978e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">HTTP Path</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p>URL to call. For Apex REST actions, you can use merge fields to set this property.</p>
            <p style="margin-bottom:0;">Beginning with Vlocity Spring '19, you can pass percentage signs in the URL by replacing the percentage sign in the Path with the variable&nbsp;<samp class="parmname">$Vlocity.Percent</samp>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">HTTP Method</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">GET, POST, PUT, PATCH, or DELETE.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Endpoint Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p>Specifies the endpoint type:</p>
            <ul>
              <li>
                <p>Apex — Invokes Apex REST. You must add the Salesforce org's domain to a Remote Site's&nbsp;<strong class="uicontrol">Remote Site URL</strong>&nbsp;field.</p>
              </li>

              <li>
                <p>Named Credential — Access Salesforce Named Credential (OAuth) identity services.</p>
              </li>

              <li>
                <p>SOAP/XML — Send requests to standard REST endpoints using XML format for the request and response bodies.</p>
              </li>

              <li>
                <p>Web — Send requests to standard REST endpoints (unauthenticated or credentials in HTTP headers).</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Named Credential</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Salesforce named credential. For Named Credential and optionally SOAP/XML endpoint types.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">HTTP Headers</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">HTTP headers specified as Key/Value pairs. Supports merge field syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Parameters</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">URL parameters specified as Key/Value pairs. Supports merge field syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Encode URI</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Uses HTML escape codes in the URI.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Cache</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Caches the response.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">With Credentials</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Requires security credentials such as a username and password.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Extra Payload</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Sends additional Key/Value pairs. Supports merge field syntax.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">Send Body</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Sends the Extra Payload as the request body for a POST action.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e46 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Send Only Extra Payload</strong>
            </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d77978e52 ">
            <p style="margin-bottom:0;">Enables the action to send Extra Payload's Key/Value pairs without including the Omniscript's data JSON.</p>
          </td>

        </tr>
      </tbody>
    </table>