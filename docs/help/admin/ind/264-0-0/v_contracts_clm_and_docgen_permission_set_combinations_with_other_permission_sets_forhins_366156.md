---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d91b5d1059ad629076ae041cddb2fbdb5c7e64c2b7fab02f45a29cbf78229398
title: CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_forhins_366156.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2a6eaf0ea5ba1b7a3d1aeec52350576394f03595657a442c02eb9bf3bb6182
description: Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Permission Set Combinations with Other Permission Sets for HINS

Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.

For information on the CLM and DocGen sample personas, see [CLM and DocGen Personas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_personas.htm&release=264.0.0&type=5 "Depending on the CLM and DocGen persona, the user has the ability to generate and design documents.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

If you're working on an Omnistudio perm-enabled org, add the respective Omnistudio license and Omnistudio permission set. For more information on Omnistudio Permission Sets, see [Omnistudio Permission Sets Licenses](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59292e63">
            <p style="margin-bottom:0;">Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59292e69">
            <p style="margin-bottom:0;">Permission Set License </p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59292e75">
            <p style="margin-bottom:0;">Permission Set </p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59292e81">
            <p style="margin-bottom:0;">Omnistudio Permission Set License and Permission Set</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59292e87">
            <p style="margin-bottom:0;">Sample Permission Set</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">CLM Administrator</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <p style="margin-bottom:0;">CLM User for HINS Industries</p>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <p style="margin-bottom:0;">ContractMgmtInd HINS Admin User</p>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio Admin (PSL)</p>
              </li>

              <li>
                <p>Omnistudio Admin (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
            <ul>
              <li>
                <p>DocGenInd Design All</p>
              </li>

              <li>
                <p>DocGenInd Runtime All</p>
              </li>

              <li>
                <p>CLMInd Admin All</p>
              </li>

              <li>
                <p>CLMInd Runtime All</p>
              </li>

              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">CLM User</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <p style="margin-bottom:0;">CLM User for HINS Industries</p>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <p style="margin-bottom:0;">ContractMgmtInd HINS Runtime User</p>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio User (PSL)</p>
              </li>

              <li>
                <p>Omnistudio User (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>

              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>

              <li>
                <p>CLMInd Runtime All</p>
              </li>

              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">DocGen Designer</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <p style="margin-bottom:0;">Document Generation User for HINS Industries</p>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <p style="margin-bottom:0;">DocGenInd HINS Designer User</p>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio Admin (PSL)</p>
              </li>

              <li>
                <p>Omnistudio Admin (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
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

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">DocGen User</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <p style="margin-bottom:0;">Document Generation User for HINS Industries</p>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <p style="margin-bottom:0;">DocGenInd HINS Runtime User</p>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio User (PSL)</p>
              </li>

              <li>
                <p>Omnistudio User (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>

              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">CLM Digital Experience Partner</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <ul>
              <li>
                <p>CLM Digital Experience Partner User for HINS Industries</p>
              </li>

              <li>
                <p>Document Generation Digital Experience User for HINS
                  Industries</p>
              </li>

            </ul>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <ul>
              <li>
                <p>ContractMgmtInd HINS Digital Experience Partner User</p>
              </li>

              <li>
                <p>DocGenInd HINS Digital Experience User</p>
              </li>

            </ul>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio Runtime for Communities (PSL)</p>
              </li>

              <li>
                <p>Omnistudio User (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>

              <li>
                <p>CLMInd Runtime All</p>
              </li>

              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e63 ">
            <p style="margin-bottom:0;">DocGen Digital Experience Customer</p>
          </td>

          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e69 ">
            <p style="margin-bottom:0;">Document Generation Digital Experience User for HINS
              Industries</p>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e75 ">
            <p style="margin-bottom:0;">DocGenInd HINS Digital Experience User</p>
          </td>

          <td data-label="Omnistudio Permission Set License and Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e81 ">
            <ul>
              <li>
                <p>Omnistudio Runtime for Communities (PSL)</p>
              </li>

              <li>
                <p>Omnistudio User (PS)</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d59292e87 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>

              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>