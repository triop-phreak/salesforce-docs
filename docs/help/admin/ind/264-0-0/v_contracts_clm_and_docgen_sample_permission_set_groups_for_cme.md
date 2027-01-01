---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2d9f830e5bff3eff3bab4542a5dfe339794d5d5c9c465e14572000db11daaeb
title: CLM and DocGen Sample Permission Set Groups for CME
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_sample_permission_set_groups_for_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_groups_for_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 185c09be50da3e522526025d40243446791d8e938d0a540bd77f1b1cebb719f0
description: A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. In CLM and DocGen, we recommend these sample permission sets and sample permission set groups for CME.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Sample Permission Set Groups for CME

A permission set group streamlines permissions assignment and management. Use a permission set group to bundle permission sets together based on user job functions. In CLM and DocGen, we recommend these sample permission sets and sample permission set groups for CME.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80333e27">
            <p style="margin-bottom:0;">Sample Permission Set Group</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80333e32">
            <p style="margin-bottom:0;">Included Sample Permission Sets</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80333e37">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME CLM Administrator</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Design All</p>
              </li>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
              <li>
                <p>CLMInd Admin All</p>
              </li>
              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>
              <li>
                <p>CLMInd Runtime All</p>
              </li>
              <li>
                <p>CLMInd FA Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on admin user job functions, such as
              monitoring, maintaining, configuring, and managing contract
              lifecycles.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME CLM User</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
              <li>
                <p>CLMInd:CLMDocuSignRuntime:All</p>
              </li>
              <li>
                <p>CLMInd Runtime All</p>
              </li>
              <li>
                <p>CLMInd FA Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on user job functions, such as
              generating contract documents and managing contract
              lifecycles.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME CLM Digital Experience Partner User</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on Digital Experience user job
              functions, such as generating contract documents and managing contract
              lifecycles in Digital Experience Partner sites.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME DocGen Designer</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Design All</p>
              </li>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on DocGen designer user job functions,
              such as creating and editing document templates.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME DocGen User</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on DocGen runtime user job functions,
              such as generating documents.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e27 ">
            <p style="margin-bottom:0;">CME DocGen Digital Experience User</p>
          </td>
          <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e32 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
            </ul>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d80333e37 ">
            <p style="margin-bottom:0;">Groups permission sets based on Digital Experience user job
              functions, such as generating documents in Digital Experience
              sites.</p>
          </td>
        </tr>
      </tbody>
    </table>