---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3264a35857e9b83fabdf88efea843439906b6ac3b3532b9e0f0ea7e3817110ef
title: Flexcard Setup Reference (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcard_setup_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_setup_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec1399d1b1dbba02688d593a79179e1eb26aad05bd1aa7d769f36e2bcfa206f
description: For the managed package runtime, the Setup panel in the Flexcard Designer provides multiple configuration options that enable a user to define the behavior of the Flexcard further. For example, update the data source and add session variables.
products:
  - Omnistudio
release: "264"
---
# Flexcard Setup Reference (Managed Package)

For the managed package runtime, the Setup panel in the Flexcard Designer provides multiple configuration options that enable a user to define the behavior of the Flexcard further. For example, update the data source and add session variables.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137342e47">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137342e53">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137342e59">
            <p style="margin-bottom:0;">Reference</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Author</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">(Disabled by default) The Author of the Flexcard. To update the Author, clone the Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Custom Lightning Stylesheet File Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Overwrite the global Lightning styles. Enter the file name of a static resource with custom Lightning styles.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Custom Newport Stylesheet File Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Overwrite the global Newport styles. Enter the file name of a static resource with custom Newport styles.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Description</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Update your Flexcard's description, visible on the Flexcards home tab and in the Flexcard Designer's header.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Data Source</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Sets a data source for the Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Event Listener</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Add a listener for a PubSub or Custom event that gets fired when a user performs an action.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Multi-Language Support</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Enable to make Custom Labels update and not cached.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_enable_multi_language_support_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, enable multi-language support on a Flexcard from the Flexcard Designer. When the multi-language support feature is on, all custom labels are updated and not cached.">Enable Multi-Language Support on a Flexcard (Managed Package)</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_custom_labels_to_supported_fields_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add custom labels to supported Flexcard element fields with the {Label} merge field. Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, or Lightning components. Add custom labels if your Flexcard supports multiple languages. The values can be translated into any language Salesforce supports.">Add Custom Labels to Supported Fields on a Flexcard (Managed Package)</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">(Disabled by default) The API name of the Flexcard. To update the Name, clone the Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Omniscript Support</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Enable when your Flexcard interacts with an LWC Omniscript, such as when embedding a Custom LWC in the Omniscript Designer, or updating an Omniscript from a Flexcard Action element.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Repeat Records</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p>Disable to display content in a Chart or Datatable that doesn't need
              repeating.</p>
            <p style="margin-bottom:0;">Deselect Repeat Records only to make a Chart or Datatable display one
              record. For all other elements, Repeat Records is required for displaying
              even one record.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Render Key</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">To rerender only the affected card record when the Flexcard updates, enter a unique key that identifies the record. Select a data field with a unique value, such as <kbd>Id</kbd>.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Required Permission</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Limits user access to a Flexcard by entering a comma-separated list of custom permissions. If this field is left empty, any user can see the Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Session Variables</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Set attributes available from a component, or store values from data sources, external systems, or hardcoded to access globally on a Flexcard.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Title</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">The title that displays in the Experience Builder (for Communities) and Lightning App Builder.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e47 ">
            <p style="margin-bottom:0;">Track Custom Data</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e53 ">
            <p style="margin-bottom:0;">Log custom data to the Vlocity Tracking Entry object. Enable Vlocity Tracking Service and OmniAnalytics in Setup &gt; Custom Settings.</p>
          </td>

          <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d137342e59 ">

          </td>

        </tr>
      </tbody>
    </table>