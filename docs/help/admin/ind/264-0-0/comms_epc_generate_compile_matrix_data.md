---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21360c2ea68ae10efc780bccc6a125c03a8ea0956aadeab7292356a484e911db
title: Generate Compile Matrix Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_epc_generate_compile_matrix_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_matrix_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54f71d8080cdc9b227e149c3064bdd184b9db77afcd9d2e02bda4067a428140a
description: Generate Compile Matrix Data job is an asynchronous batch job that populates compiled matrix data for the core attribute-based pricing setup.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Generate Compile Matrix Data

Generate Compile Matrix Data job is an asynchronous batch job that populates compiled matrix data for the core attribute-based pricing setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184498e34">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184498e40">
            <p style="margin-bottom:0;">All Releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">Apex name</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 ">
            —</td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">Where to run this job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 ">
            <p style="margin-bottom:0;">​On the Vlocity CMT Administration page, click <strong class="uicontrol">EPC Jobs</strong>. On the EPC Jobs page, click <strong class="uicontrol">Start</strong> next to GENERATE COMPILE MATRIX DATA.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">Risks of running this job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 ">

            High risk</td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">When not to run this job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 "> When the GENERATE EPC COMPILE DATA job is running.</td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">When to run this job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 ">
            <ul>
              <li>
                <p>After the core attribute-based pricing step is set up in Pricing Plan.</p>
              </li>

              <li>
                <p>Each time after the attribute-based pricing step is updated.</p>
              </li>

              <li>
                <p>Each time after the pricing matrix or pricing plans step is modified.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e34 ">
            <p style="margin-bottom:0;">More information</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d184498e40 "> —</td>

        </tr>
      </tbody>
    </table>