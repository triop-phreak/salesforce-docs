---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 891c44549211a8b93986ad03a99ed8266ad51569c60589c8f3515aea7e08890d
title: Support for Template Designer in Core and Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_support_for_designer_in_core_and_ss_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_support_for_designer_in_core_and_ss_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11371f1b39b6c4cfb373d40fe7942fefce793f18aa0766c7c6a0ff7ae03a5921
description: The combinations of managed packages that support the transition from the manage package designer to the document template designer in Salesforce core. In core, the designer is named Design Document Templates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Support for Template Designer in Core and Server-Side Document Generation

The combinations of managed packages that support the transition from the manage package designer to the document template designer in Salesforce core. In core, the designer is named Design Document Templates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:15%">
          <col style="width:35%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44669e42">Combination</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44669e45">Managed Package Runtime Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44669e48">Transition to DocGen Designer in Core</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44669e51">Document Template</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Combination" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e42 ">
              <p>Omnistudio for Vlocity</p>
              <p>+</p>
              <p style="margin-bottom:0;">{INS or CME package}</p>
            </td>

            <td data-label="Managed Package Runtime Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e45 ">N/A</td>

            <td data-label="Transition to DocGen Designer in Core" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e48 ">Not Supported</td>

            <td data-label="Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e51 ">Use the document templates created in the INS and CME packages to generate documents by using the server-side mechanism.</td>

          </tr>
          <tr class="">
            <td data-label="Combination" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e42 ">
              <p>Omnistudio Standard</p>
              <p>+</p>
              <p style="margin-bottom:0;">{INS or CME package}</p>
            </td>

            <td data-label="Managed Package Runtime Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e45 ">
              <ul>
                <li>Turned Off</li>

                <li>
                  <p>Turned On</p>
                </li>

              </ul>
            </td>

            <td data-label="Transition to DocGen Designer in Core" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e48 ">Supported</td>

            <td data-label="Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e51 ">
              <ul>
                <li>
                  <p>Use the document templates created in the INS and CME packages to generate documents by using the server-side mechanism.</p>
                </li>

                <li>
                  <p>In addition, use the document templates created in core to generate documents by using the server-side mechanism.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Combination" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e42 ">
              <p>Omnistudio Standard</p>
              <p>+</p>
              <p style="margin-bottom:0;">Omnistudio Package</p>
            </td>

            <td data-label="Managed Package Runtime Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e45 ">N/A</td>

            <td data-label="Transition to DocGen Designer in Core" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e48 ">Supported</td>

            <td data-label="Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e51 ">
              <ul>
                <li>
                  <p>Use the document templates created in the Omnistudio package to generate documents by using the server-side mechanism.</p>
                </li>

                <li>
                  <p>In addition, use the document templates created in core to generate documents by using the server-side mechanism.</p>
                </li>

                <li>
                  <p>Also, the document template supports client-side document generation, Omnistudio Omniscripts, and Integration Procedures.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Combination" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e42 ">Omnistudio Standard without any package</td>

            <td data-label="Managed Package Runtime Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e45 ">N/A</td>

            <td data-label="Transition to DocGen Designer in Core" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e48 ">Supported</td>

            <td data-label="Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e51 ">Use the document templates created in core to generate documents by using the server-side mechanism.</td>

          </tr>
          <tr class="">
            <td data-label="Combination" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e42 ">
              <p>Omnistudio Standard</p>
              <p>+</p>
              <p style="margin-bottom:0;">INS or CME Package and Omnistudio Package (side-by-side package installation)</p>
            </td>

            <td data-label="Managed Package Runtime Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e45 ">Turned On or Turned Off</td>

            <td data-label="Transition to DocGen Designer in Core" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e48 ">Not Supported</td>

            <td data-label="Document Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d44669e51 ">
              <p style="margin-bottom:0;">Not Recommended.</p>
              <p style="margin-bottom:0;">Important: The installation of the Omnistudio Standard and Salesforce Industries packages in the same org can result in errors.</p>
            </td>

          </tr>
        </tbody>
      </table>