---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55fb0f2f83bcde4196105489b26ecc64bc324641343ceebeb50d4940bc6993ea
title: Intelligence Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_intelligence_action_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_intelligence_action_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9efb9f118f647fe09813e3f71f340d806a96745043e085e4ac677151ffb4e72f
description: The Intelligence Action provides input to and runs an Intelligence Machine on Omnistudio.
products:
  - Omnistudio
release: "264"
---
# Intelligence Action for Integration Procedures

The Intelligence Action provides input to and runs an Intelligence Machine on Omnistudio.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8028e34">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8028e40">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e34 ">
            <p style="margin-bottom:0;">Machine Developer Name</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e40 ">
            <p style="margin-bottom:0;">Specifies the name of the Intelligence Machine.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e34 ">
            <p style="margin-bottom:0;">Input Data</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e40 ">
            <p>Specifies values for the Input Parameters of the Intelligence
              Machine. Typically these are:</p><a name="os_standard_intelligence_action_for_integration_procedures__ul_avr_mx2_hcf"><!-- --></a>
            <ul id="os_standard_intelligence_action_for_integration_procedures__ul_avr_mx2_hcf">
              <li>
                <p>ContextId — The Id of the person to whom the Intelligence
                  Resources are directed. This is typically a Contact, but it
                  can be any sObject that supports Profile Attributes.</p>
              </li>

              <li>
                <p>pageSize — The number of Intelligence Resources to present to
                  the person. This is optional. The default is 2.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e34 ">
            <p style="margin-bottom:0;">Items to Rank Path</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8028e40 ">
            <p style="margin-bottom:0;">Specifies the JSON path to the list of Intelligence Resources that
              the Intelligence Machine can offer the user. This is optional. By
              default all applicable Intelligence Resources are presented.</p>
          </td>

        </tr>
      </tbody>
    </table>