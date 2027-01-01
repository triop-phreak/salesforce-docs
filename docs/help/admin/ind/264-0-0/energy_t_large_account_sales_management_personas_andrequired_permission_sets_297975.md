---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 077b5a4fddadfaf1c170581b7143e58959cc77e432c0422661d4137c6d805546
title: Configure Permissions for Large Account Sales Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_large_account_sales_management_personas_andrequired_permission_sets_297975.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_large_account_sales_management_personas_andrequired_permission_sets_297975.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2272b1c0d3191d80a6d01e1c3d8e02fd4f545d853c937f54d8efd33847387cb
description: Sales Agents and Team Leads are two common Large Account Sales Management users. Learn more about the recommended permissions for these users.
products:
  - Energy and Utilities
release: "264"
---
# Configure Permissions for Large Account Sales Management Users

Sales Agents and Team Leads are two common Large Account Sales Management users. Learn more about the recommended permissions for these users.

## Recommended Permissions

The table provides a detailed mapping of the common personas in Large Account Sales Management, along with their recommended permissions. The table lists energy-specific permission sets along with the common permission sets, such as CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets and CLM and DocGen Permission Set Licenses and Permission Sets for CME.

Ensure that you have updated a CPQ or DC permission set with a sample code that enables access to the custom setting vlocity\_cmt\_\_CustomObjectMap\_\_c. See [Configure Your Org for Large Account Sales Management](https://help.salesforce.com/s/articleView?id=ind.energy_t_set_up_your_target_org_to_migrate_large_sales_account_managementcomponents_for_energyutilities_297384.htm&release=264.0.0&type=5 "Configure your org for Large Account Sales Management. After you complete this configuration, you can download and deploy the Large Account Sales Management components.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96019e54">
              <p style="margin-bottom:0;">Persona</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96019e60">
              <p style="margin-bottom:0;">Managed Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96019e66">
              <p style="margin-bottom:0;">Sample Permission Set Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96019e72">
              <p style="margin-bottom:0;">Additional Permission Sets</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e54 ">
              <p style="margin-bottom:0;">Sales Agent</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e60 ">
              <ul>
                <li>
                  EAndUCloudSalesRuntime
                </li>

                <li>
                  OmniStudioUser
                </li>

                <li>DocGenIndCmeRuntimeUser </li>

                <li>OmniStudio User_Read</li>

              </ul>
            </td>

            <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e66 ">
              E&amp;U Sales Agent User
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e72 ">
              <ul>
                <li>
                  EnergyRuntimeB2BSalesAgent
                </li>

                <li>
                  EnergyRuntimeService
                </li>

                <li>
                  EnergyRuntimeB2CSalesAgent
                </li>

                <li>
                  Base:Runtime:ReadOnly
                </li>

                <li>Base:Runtime:ViewAndManageBillPayment </li>

                <li>
                  EPC:ReadOnly:All
                </li>

                <li>
                  CPQ:Runtime:CartOperations
                </li>

                <li>
                  CPQ:Runtime:ViewAndApplyDiscounts
                </li>

                <li>
                  CPQ:Runtime:CPQCartUI
                </li>

                <li>
                  DC:Runtime:Shopping
                </li>

                <li>
                  SFI OmniObjects Permissions OR OmniStudio User (For OmniScript enabled Org)
                </li>

                <li>
                  DocGen:Runtime:All
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e54 ">
              <p style="margin-bottom:0;">Team Lead</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e60 "><a name="energy_t_large_account_sales_management_personas_andrequired_permission_sets_297975__uuid-019a9646-d000-fa9f-ef77-df9e4fa7951e_itemizedlist-idm2653282541226294"><!-- --></a>
              <ul id="energy_t_large_account_sales_management_personas_andrequired_permission_sets_297975__uuid-019a9646-d000-fa9f-ef77-df9e4fa7951e_itemizedlist-idm2653282541226294">
                <li>
                  EAndUCloudSalesRuntime
                </li>

                <li>
                  OmniStudioUser
                </li>

                <li>DocGenIndCmeRuntimeUser</li>

                <li>OmniStudio User_Read</li>

              </ul>
            </td>

            <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e66 ">
              E&amp;U Sales Team Lead
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d96019e72 ">
              <ul>
                <li>
                  EnergyRuntimeB2BSalesTeamLead
                </li>

                <li>
                  EnergyRuntimeB2CSalesAgent
                </li>

                <li>
                  Base:Runtime:ReadOnly
                </li>

                <li>Base:Runtime:ViewAndManageBillPayment </li>

                <li>
                  EPC:ReadOnly:All
                </li>

                <li>
                  CPQ:Runtime:CartOperations
                </li>

                <li>
                  CPQ:Runtime:ViewAndApplyDiscounts
                </li>

                <li>
                  CPQ:Runtime:CPQCartUI
                </li>

                <li>
                  DC:Runtime:Shopping
                </li>

                <li>
                  SFI OmniObjects Permissions OR OmniStudio User (For OmniScript enabled Org)
                </li>

                <li>
                  DocGen:Runtime:All
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## See Also

- [What are Permission Set Licenses, Permission Set Groups, and Permission Sets?](https://help.salesforce.com/s/articleView?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&language=en_US&type=5)
- [Energy & Utilities Cloud Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_energyutilities_cloud_permission_set_licenses_and_permissionsets_245626.htm&language=en_US&type=5)