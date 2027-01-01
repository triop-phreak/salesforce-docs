---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4f8a00d318c0ce468d807db16d672ee7331d10dfe882ccfe6bb3bf51536d64f
title: Flexcards Publish Options Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_publish_options_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_publish_options_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2786816399d7374ac55cb9f0521107f4aed86c26cc940237781533122ac1284b
description: For the managed package runtime, Flexcard Publish Options properties are configurable after activating a Flexcard. Define metadata values and update theffd SVG icon for your generated Flexcard LWC from the Flexcard Designer.
products:
  - Omnistudio
release: "264"
---
# Flexcards Publish Options Properties (Managed Package)

For the managed package runtime, Flexcard Publish Options properties are configurable after activating a Flexcard. Define metadata values and update theffd SVG icon for your generated Flexcard LWC from the Flexcard Designer.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201238e47">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201238e53">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201238e59">
            <p style="margin-bottom:0;">Reference</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Master Label</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">Update the visible name of generated LWC as you want it to appear in the Lightning App Builder and Experience Builder. The default is the Name you used to create the Flexcard and, which is visible in the Setup panel.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Description</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">Enter a description for your generated LWC.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">API Version</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">Defines the API version of your generated LWC. The default is the API version used when creating the Flexcard. When creating a new Flexcard, the default value is the current API version.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Runtime Namespace</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">(Read-Only) Defines the Vlocity package namespace.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Is Exposed</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">When enabled, your card component is public. By default, this feature is enabled.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Targets</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p>Select where your generated LWC is accessible. By default, <strong class="uicontrol">Home Page</strong>, <strong class="uicontrol">Record Page</strong>, and <strong class="uicontrol">App Page</strong> are selected to enable use on a custom home page, a record page, and an app home page.</p>
            <p style="margin-bottom:0;">To enable the use of your LWC on an Experience Builder site, select <strong class="uicontrol">Community Page</strong>. To enable the use of your generated LWC on an Experience Builder site with configurable properties, select <strong class="uicontrol">Community Default</strong>.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Editor</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">Manually configure meta data values. For example, add properties to a Target.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags" target="_blank">Configuration File Tags</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e47 ">
            <p style="margin-bottom:0;">Add SVG Resource</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e53 ">
            <p style="margin-bottom:0;">Add an SVG resource as a custom icon for your generated LWC to easily identify it in the Experience Builder for Communities and Lightning App Builder for Lightning pages.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d201238e59 ">

          </td>

        </tr>
      </tbody>
    </table>