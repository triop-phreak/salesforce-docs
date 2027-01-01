---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45b3f16af89fe2fa20df20454f5145017b10398f4cca89f4cf837892a1f4ed41
title: Set Values Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_values_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_values_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39ce3c6c89053f73edcc6bf7ebab520a7a18954618f317d94bd2a71b6f79133b
description: For the managed package runtime, these properties are unique to or function in a unique manner in Set Values actions. The Set Values action sets values in the data JSON of an Integration Procedure literally, using merge fields, or using formulas.
products:
  - Omnistudio
release: "264"
---
# Set Values Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Set Values actions. The Set Values action sets values in the data JSON of an Integration Procedure literally, using merge fields, or using formulas.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321385e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321385e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d321385e46 ">
            <p style="margin-bottom:0;">Element Value Map: Element Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321385e52 ">
            <p style="margin-bottom:0;">The JSON node for which the value is to be
              set.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d321385e46 ">
            <p style="margin-bottom:0;">Element Value Map: Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321385e52 ">
            <p>The value to assign to the JSON node. Options:</p>
            <ul>
              <li>
                <p>Merge fields from a previous step (%elementName%)</p>
              </li>

              <li>
                <p>Literal value</p>
              </li>

              <li>
                <p>Concatenated values</p>
              </li>

              <li>
                <p>Results of formulas and functions</p>
              </li>

              <li>
                <p>Expressions that combine the options: "Case Status: %caseStatus%"</p>
              </li>

            </ul>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> By default, if an IF function output is a large number, it's
                    converted to scientific notation. To prevent this conversion if the large
                    number is an identifier and not a math operand, wrap the IF function in a
                    TOSTRING function.</div>
                </div>
              </div>
            </div>
          </td>

        </tr>
      </tbody>
    </table>