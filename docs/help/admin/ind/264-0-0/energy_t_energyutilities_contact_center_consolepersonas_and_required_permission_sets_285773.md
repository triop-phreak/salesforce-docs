---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e00658264aa0aadaac3a7fb0093ad7d82b003630eff5649900068d12f3f06c3
title: Configure Permissions for Energy & Utilities Contact Center Console Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_energyutilities_contact_center_consolepersonas_and_required_permission_sets_285773.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_energyutilities_contact_center_consolepersonas_and_required_permission_sets_285773.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a395599af44940ecb0d85dd265af1b70d2ff0aabfb4e539c3e58ad41d0685a9d
description: Service Agents, Service Administrators, and SFS Contractors are three common types of Contact Center Console users. Learn more about the recommended permissions for these users.
products:
  - Energy and Utilities
release: "264"
---
# Configure Permissions for Energy & Utilities Contact Center Console Users

Service Agents, Service Administrators, and SFS Contractors are three common types of Contact Center Console users. Learn more about the recommended permissions for these users.

## Recommended Permissions

This table provides a detailed mapping of common personas in Contact Center Console along with their recommended permissions. The table lists Energy Cloud permission sets along with CME permission sets, such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&type=5&language=en_US) and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_licenses_for_cme.htm&type=5&language=en_US).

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61773e59">
              <p style="margin-bottom:0;">Persona</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61773e65">
              <p style="margin-bottom:0;">Managed Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61773e71">
              <p style="margin-bottom:0;">Sample Permission Set Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61773e77">
              <p style="margin-bottom:0;">Additional Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61773e83">Lightning Record Pages</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e59 ">
              <p style="margin-bottom:0;">Service Agent</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e65 ">
              <ul>
                <li>
                  <p>EAndU Cloud Service Runtime</p>
                </li>

                <li>
                  <p>OmniStudioUser</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntime</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e71 ">
              <p style="margin-bottom:0;">E&amp;U Service Agent User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e77 ">
              <ul>
                <li>
                  <p>EnergyRuntimeService</p>
                </li>

                <li>
                  <p>EnergyRuntimeIDVService</p>
                </li>

                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>Base:Runtime:ViewAndManageBillPayment</p>
                </li>

                <li>
                  <p>EPC:ReadOnly:All</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions (For Omni objects on Managed Package), OR OmniStudio User (For OmniScript enabled Org)</p>
                </li>

                <li>
                  <p>DocGen:Runtime:All</p>
                </li>

              </ul>
            </td>

            <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e83 ">
              <ul>
                <li>
                  <p>Account Utility Console LEX Page</p>
                </li>

                <li>
                  <p>VLP_LEX_Service_Console</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e59 ">
              <p style="margin-bottom:0;">Service Administrator</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e65 ">
              <ul>
                <li>
                  <p>EAndUCloudServiceRuntime</p>
                </li>

                <li>
                  <p>OmniStudioAdmin</p>
                </li>

                <li>
                  <p>OmniStudioUser</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntimeUser</p>
                </li>

                <li>
                  <p>DocGenIndCmeDesignerUser</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e71 ">
              <p style="margin-bottom:0;">E&amp;U Service Admin User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e77 ">
              <ul>
                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>Base:Runtime:ViewAndManageBillPayment</p>
                </li>

                <li>
                  <p>EPC:Design:All</p>
                </li>

                <li>
                  <p>EPC:Admin:All</p>
                </li>

                <li>
                  <p>EnergyRuntimeServiceAdmin</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions - Admin (For Omni objects on Managed Package), OR OmniStudio Admin (For OS enabled Org)</p>
                </li>

                <li>
                  <p>DocGen:Design:All</p>
                </li>

                <li>
                  <p>DocGen:Runtime:All</p>
                </li>

              </ul>
            </td>

            <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e83 ">
              <ul>
                <li>
                  <p>Account Utility Console LEX Page</p>
                </li>

                <li>
                  <p>VLP_LEX_Service_Console</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e59 ">
              <p style="margin-bottom:0;">SFS Contractor</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e65 ">
              <ul>
                <li>
                  <p>EAndUCloudBaseRuntime</p>
                </li>

                <li>
                  <p>OmniStudio Runtime for Communities</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e71 ">
              <p style="margin-bottom:0;">E&amp;U SFS Contractor User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e77 ">
              <ul>
                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>EnergyRuntimeServiceSFS</p>
                </li>

                <li>
                  <p>Field Service Admin Permissions</p>
                </li>

              </ul>
            </td>

            <td data-label="Lightning Record Pages" class="slds-cell-wrap" style="vertical-align:top;" headers="d61773e83 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## See Also

- [What are Permission Set Licenses, Permission Set Groups, and Permission Sets?](https://help.salesforce.com/s/articleView?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&type=5&language=en_US)
- [Energy & Utilities Cloud Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_energyutilities_cloud_permission_set_licenses_and_permissionsets_245626.htm&type=5&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US)