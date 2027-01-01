---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1e0b2e4900dfe3081eee84337b0018d29f826ca15ae7a997d48e63ce337e1fe
title: Configure Permissions for Customer Acquisition Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_customer_acquisition_management_personas_andrequired_permission_sets_292080.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_customer_acquisition_management_personas_andrequired_permission_sets_292080.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd8d6bdfc6286f2099766417cad370d5cc2c1f42f4e2e4d8e7fb60abe5e0b749
description: Common personas in Customer Acquisition Management include sales agents, sales administrators, prospective, and existing customers. Learn more about the recommended permissions for these users.
products:
  - Energy and Utilities
release: "264"
---
# Configure Permissions for Customer Acquisition Management Users

Common personas in Customer Acquisition Management include sales agents, sales administrators, prospective, and existing customers. Learn more about the recommended permissions for these users.

## Recommended Permissions

This table provides a detailed mapping of common personas in Customer Acquisition Management along with their recommended permissions. The table lists energy-specific permission sets along with the common permission sets, such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&type=5&language=en_US) and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_licenses_for_cme.htm&type=5&language=en_US).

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34826e59">
              <p style="margin-bottom:0;">Persona</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34826e65">
              <p style="margin-bottom:0;">Managed Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34826e71">
              <p style="margin-bottom:0;"> Permission Set Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34826e77">
              <p style="margin-bottom:0;">Additional Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34826e83">Additional Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e59 ">
              <p style="margin-bottom:0;">Sales Agent</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e65 ">
              <ul>
                <li>
                  <p>EAndUCloudSalesRuntime</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntimeUser</p>
                </li>

                <li>
                  <p>OmniStudio_User_Read</p>
                </li>

              </ul>
            </td>

            <td data-label="Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e71 ">
              <p style="margin-bottom:0;">E&amp;U Sales Agent User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e77 ">
              <ul>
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
                  <p>CPQ:Runtime:CartOperations</p>
                </li>

                <li>
                  <p>CPQ:Runtime:ViewAndApplyDiscounts</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CPQCartUI</p>
                </li>

                <li>
                  <p>DC:Runtime:Shopping</p>
                </li>

                <li>
                  <p>EnergyRuntimeB2CSalesAgent</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions</p>
                </li>

                <li>
                  <p>DocGen:Runtime:All</p>
                </li>

              </ul>
            </td>

            <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e83 ">
              <ul>
                <li>Assign the Apex classes included in the<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&amp;language=en_US&amp;type=5" target="_blank"> EnergyRuntimeB2CSalesAgent</a> permission set to this user's profile.</li>

                <li>Add the <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&amp;language=en_US&amp;type=5" target="_blank">EnergyRuntimeB2CSalesAgent</a> permission set as a member of the Digital Experience site workspace. For more information, see <a href="https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&amp;type=5&amp;language=en_US" target="_blank">Add Members to Your Experience Cloud Site</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e59 ">
              <p style="margin-bottom:0;">Sales Administrator</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e65 ">
              <ul>
                <li>
                  <p>EAndUCloudSalesRuntime</p>
                </li>

                <li>
                  <p>OmniStudioAdmin</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntimeUser</p>
                </li>

                <li>
                  <p>DocGenIndCmeDesignerUser</p>
                </li>

                <li>
                  <p>OmniStudio_User_Read</p>
                </li>

              </ul>
            </td>

            <td data-label="Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e71 ">
              <p style="margin-bottom:0;">E&amp;U Sales Admin User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e77 ">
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
                  <p>CPQ:Runtime:CartOperations</p>
                </li>

                <li>
                  <p>DC:Runtime:Shopping</p>
                </li>

                <li>
                  <p>CPQ:Admin:All</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CPQCartUI</p>
                </li>

                <li>
                  <p>CPQ:Runtime:ViewAndApplyDiscounts</p>
                </li>

                <li>
                  <p>EnergyRuntimeB2CSalesAdmin</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions - Admin</p>
                </li>

                <li>
                  <p>DocGen:Design:All</p>
                </li>

                <li>
                  <p>DocGen:Runtime:All</p>
                </li>

              </ul>
            </td>

            <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e83 ">
              <ul>
                <li>Assign the Apex classes in the<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&amp;language=en_US&amp;type=5" target="_blank"> EnergyRuntimeB2CSalesAdmin</a> permission set to this user's profile.</li>

                <li>
                  <p>Add the <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&amp;language=en_US&amp;type=5" target="_blank">EnergyRuntimeB2CSalesAgent</a> permission set as a member of the Digital Experience site workspace. For more information, see <a href="https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&amp;type=5&amp;language=en_US" target="_blank">Add Members to Your Experience Cloud Site</a>.</p>
                </li>

                <li>
                  <p>Assign the <kbd>View All Data</kbd> system permission to this user's profile.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e59 ">
              <p style="margin-bottom:0;">Digital Experience Customer (existing customer)</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e65 ">
              <ul>
                <li>
                  <p>EAndUCloudCCRuntime</p>
                </li>

                <li>
                  <p>OmniStudio Runtime for Communities</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntimeCCUser</p>
                </li>

              </ul>
            </td>

            <td data-label="Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e71 ">
              <p style="margin-bottom:0;">E&amp;U Sales CC User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e77 ">
              <ul>
                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>Base:Runtime:ViewAndManageBillPayment</p>
                </li>

                <li>
                  <p>EnergyRuntimeB2CSalesCustomerCommunityUser</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CartOperations</p>
                </li>

                <li>
                  <p>DC:Runtime:Shopping</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions</p>
                </li>

                <li>
                  <p>DocGen:Runtime:All</p>
                </li>

              </ul>
            </td>

            <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e83 ">
              <ul>
                <li>Assign the Apex classes included in the<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalescustomercommunityuser_246861.htm&amp;language=en_US&amp;type=5" target="_blank"> EnergyRuntimeB2CSalesCustomerCommunityUser</a> permission set to this user's profile.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e59 ">
              <p style="margin-bottom:0;">Guest User (prospective customer)</p>
            </td>

            <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e65 "><a name="energy_t_customer_acquisition_management_personas_andrequired_permission_sets_292080__uuid-94daf835-6e35-e3b9-1749-cf7fbf27f54f_itemizedlist-idm2653291097561932"><!-- --></a>
              <ul id="energy_t_customer_acquisition_management_personas_andrequired_permission_sets_292080__uuid-94daf835-6e35-e3b9-1749-cf7fbf27f54f_itemizedlist-idm2653291097561932">
                <li>
                  <p>EAndUCloudSalesRuntime</p>
                </li>

                <li>
                  <p>DocGenIndCmeRuntimeUser</p>
                </li>

                <li>
                  <p> OmniStudio_User_Read</p>
                </li>

              </ul>
            </td>

            <td data-label="Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e71 ">
              <p style="margin-bottom:0;">E&amp;USales Guest User</p>
            </td>

            <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e77 ">
              <ul>
                <li>
                  <p>EnergyRuntimeB2CSales</p>
                </li>

                <li>
                  <p>SFI OmniObjects Permissions - Guest User</p>
                </li>

              </ul>
            </td>

            <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d34826e83 ">
              <ul>
                <li>Assign the Apex classes included in the<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_energyruntimeb2csalesagent__246402.htm&amp;language=en_US&amp;type=5" target="_blank"> EnergyRuntimeB2CSalesAgent</a> permission set to this user's profile.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## See Also

- [What are Permission Set Licenses, Permission Set Groups, and Permission Sets?](https://help.salesforce.com/s/articleView?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&language=en_US&type=5)
- [Energy & Utilities Cloud Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_energyutilities_cloud_permission_set_licenses_and_permissionsets_245626.htm&language=en_US&type=5)
- [Working with System Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=sf.perm_sets_system_perms.htm&amp%3btype=5&language=en_US&type=5)