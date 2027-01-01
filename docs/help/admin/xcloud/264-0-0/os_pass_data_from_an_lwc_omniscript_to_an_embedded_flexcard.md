---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763cb683b01f9792cbcbce1a4fc6fd8834772840e1531428f1d1de3503de2cef
title: Pass Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a69b5d90085461e4659ad5c323c97688e13b1a741581d36b221864d35c1497
description: For the managed package runtime, to populate data fields and perform actions on a Flexcard embedded in an LWC Omniscript, you can pass data from an Omniscript's data JSON to the Flexcard. Embed a Flexcard inside an LWC Omniscript with the Custom Lighting Web Component element.
products:
  - Omnistudio
release: "264"
---
# Pass Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)

For the managed package runtime, to populate data fields and perform actions on a Flexcard embedded in an LWC Omniscript, you can pass data from an Omniscript's data JSON to the Flexcard. Embed a Flexcard inside an LWC Omniscript with the Custom Lighting Web Component element.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

There are three ways to pass data from the LWC Omniscript to the embedded Flexcard:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d279950e51">
              <p style="margin-bottom:0;">Options</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d279950e57">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d279950e63">
              <p style="margin-bottom:0;">Reference</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e51 ">
              <p style="margin-bottom:0;">Pass a set of records</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e57 ">
              <p style="margin-bottom:0;">Use the <strong class="uicontrol">records</strong>
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.">global context variable</a> to map data from the LWC Omniscript to
                an emdedded Flexcard.
              </p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e63 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e51 ">
              <p style="margin-bottom:0;">Pass the recordId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e57 ">
              <p style="margin-bottom:0;">Pass the <strong class="uicontrol">recordId</strong>
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.">global context variable</a> from the LWC Omniscript to the
                Flexcard.
              </p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e63 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e51 ">
              <p style="margin-bottom:0;">Pass a parent object</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e57 ">
              <p style="margin-bottom:0;">Pass a Parent object containing parent attributes to the Flexcard from
                the LWC Omniscript. The Omniscript is the parent of the embedded
                Flexcard. The <strong class="uicontrol">Parent</strong>
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.">global context variable</a>, such as
                <kbd>{Parent.Id}</kbd>, must be used in the Flexcard where
                the merge field is supported.
              </p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d279950e63 ">

            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To update the Flexcard whenever the passed-in Omniscript data changes, add a **Property Name** of listen-os-data-change and a **Property Source** of true to the Omniscript's Custom LWC element properties for the Flexcard.

- **[Map Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_map_data_from_an_lwc_omniscript_to_an_embedded_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after embedding a Flexcard inside an LWC Omniscript, map records from the Omniscript to data fields in the Flexcard. For example, populate a list of Flexcards from an array in an Omniscript. In this scenario, the Flexcard uses data from the Omniscript instead of its own data source.
- **[Pass the RecordId from an Omniscript to Run a Query on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_the_recordid_from_an_omniscript_to_run_a_query_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, pass the **recordId** context variable from an LWC Omniscript to an embedded Flexcard to run a query on the Flexcard. The query returns the data that populates the Flexcard data fields and actions.
- **[Pass a Parent Object from an LWC Omniscript to Run a Query on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_a_parent_object_from_an_lwc_omniscript_to_run_a_query_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, pass a Parent object from the LWC Omniscript to the Flexcard. The LWC Omniscript is the parent of the embedded Flexcard. The **Parent** context variable must be used in the Flexcard where merge fields are supported, such as {Parent.Id}.