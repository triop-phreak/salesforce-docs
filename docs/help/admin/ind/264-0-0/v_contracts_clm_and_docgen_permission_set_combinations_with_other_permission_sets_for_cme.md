---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d76546aae6f764a6dfae5754bbbc0a414c06a7e6438518c1c02d11225645561
title: CLM and DocGen Permission Set Combinations with Other Permission Sets for CME
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb5f7dd95e011d0b0e1746aa4f551b3f89712529dd8e4becaa44bbeae509df8
description: Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM and DocGen Permission Set Combinations with Other Permission Sets for CME

Many of the tasks require that you understand permission set combinations. The table below provides a detailed mapping of the sample personas with the required managed permissions sets and sample permission sets. The table lists CLM and DocGen specific permission sets along with additional permission sets required for certain features.

For information on the CLM and DocGen sample personas, see [CLM and DocGen Personas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_personas.htm&release=264.0.0&type=5 "Depending on the CLM and DocGen persona, the user has the ability to generate and design documents.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

If you're working on an Omnistudio perm-enabled org, add the respective Omnistudio license and Omnistudio permission set. For more information on Omnistudio Permission Sets, see [Omnistudio Permission Sets Licenses](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e48">
            <p style="margin-bottom:0;">Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e53">
            <p style="margin-bottom:0;">Permission Set License</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e58">
            <p style="margin-bottom:0;">Permission Set</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e63">
            <p style="margin-bottom:0;">Omnistudio Permission Set License and Omnistudio Permission Set
            </p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e68">
            <p style="margin-bottom:0;">Sample Permission Set Group</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14856e73">
            <p style="margin-bottom:0;"> Sample Permission Sets</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">CLM Administrator</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <p style="margin-bottom:0;">CLM User for CME Industries</p>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <p style="margin-bottom:0;">ContractMgmtInd CME Admin User</p>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio Admin (PSL)</p>
              </li>
              <li>
                <p>Omnistudio Admin (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME CLM Administrator</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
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
              <li>
                <p>CLMInd FA Runtime All</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme__note_61d00eb4552c89014dd5942faef1ddb3"><a name="v_contracts_clm_and_docgen_permission_set_combinations_with_other_permission_sets_for_cme__note_61d00eb4552c89014dd5942faef1ddb3"><!-- --></a><span class="slds-text-title_caps">Note</span>
                      <p>Assign the <a href="https://help.salesforce.com/s/articleview?id=ind.comms_t_cpq_runtime_viewandapplydiscounts_252308.htm&amp;type=5" target="_blank">CPQ Runtime View And
                          Apply Discounts</a> and <a href="https://help.salesforce.com/s/articleview?id=ind.comms_t_cpq_runtime_cpqcartui_251912.htm&amp;type=5" target="_blank">CPQ Runtime CPQ Cart
                          UI </a>permission sets to the user to create frame agreements.</p>
                    </div>
                  </div>
                </div>

              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">CLM User</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <p style="margin-bottom:0;">CLM User for CME Industries</p>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <p style="margin-bottom:0;">ContractMgmtInd CME Runtime User</p>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio User (PSL)</p>
              </li>
              <li>
                <p>Omnistudio User (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME CLM User</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
            <ul>
              <li>
                <p>DocGenInd Runtime All</p>
              </li>
              <li>
                <p>DocGenInd DocuSign Runtime All</p>
              </li>
              <li>
                <p>CLMInd DocuSign Runtime All</p>
              </li>
              <li>
                <p>CLMInd Runtime All</p>
              </li>
              <li>
                <p>CLMInd FA Runtime All</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                      <p>Assign the <a href="https://help.salesforce.com/s/articleview?id=ind.comms_t_cpq_runtime_viewandapplydiscounts_252308.htm&amp;type=5" target="_blank">CPQ Runtime View
                          And Apply Discounts</a> and <a href="https://help.salesforce.com/s/articleview?id=ind.comms_t_cpq_runtime_cpqcartui_251912.htm&amp;type=5" target="_blank">CPQ Runtime CPQ
                          Cart UI</a> permission sets to the user to create frame
                        agreements.</p>
                    </div>
                  </div>
                </div>

              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">DocGen Designer</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <p style="margin-bottom:0;">Document Generation User for CME Industries</p>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <p style="margin-bottom:0;">DocGenInd CME Designer User</p>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio Admin (PSL)</p>
              </li>
              <li>
                <p>Omnistudio Admin (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME DocGen Designer</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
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
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">DocGen User</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <p style="margin-bottom:0;">Document Generation User for CME Industries</p>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <p style="margin-bottom:0;">DocGenInd CME Runtime User</p>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio User (PSL)</p>
              </li>
              <li>
                <p>Omnistudio User (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME DocGen User</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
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
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">CLM Digital Experience Partner</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <ul>
              <li>
                <p>CLM Digital Experience Partner User for CME Industries</p>
              </li>
              <li>
                <p>Document Generation Digital Experience User for CME
                  Industries</p>
              </li>
            </ul>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <ul>
              <li>
                <p>ContractMgmtInd CME Digital Experience Partner User</p>
              </li>
              <li>
                <p>DocGenInd CME Digital Experience User</p>
              </li>
            </ul>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio Runtime for Communities (PSL)</p>
              </li>
              <li>
                <p>Omnistudio User (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME CLM Digital Experience Partner User</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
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
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e48 ">
            <p style="margin-bottom:0;">DocGen Digital Experience Customer</p>
          </td>
          <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e53 ">
            <p style="margin-bottom:0;">Document Generation Digital Experience User for CME
              Industries</p>
          </td>
          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e58 ">
            <p style="margin-bottom:0;">DocGenInd CME Digital Experience User</p>
          </td>
          <td data-label="Omnistudio Permission Set License and Omnistudio Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e63 ">
            <ul>
              <li>
                <p>Omnistudio Runtime for Communities (PSL)</p>
              </li>
              <li>
                <p>Omnistudio User (PS)</p>
              </li>
            </ul>
          </td>
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e68 ">
            <p style="margin-bottom:0;">CME DocGen Digital Experience User</p>
          </td>
          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d14856e73 ">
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