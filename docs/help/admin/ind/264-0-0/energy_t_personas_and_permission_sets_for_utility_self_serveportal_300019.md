---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c5e13ca3dc99034e81f9738cc880de1be4f713c2f346002381ad4fef4113ee5
title: Configure Permissions for Utility Self Service Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_personas_and_permission_sets_for_utility_self_serveportal_300019.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_personas_and_permission_sets_for_utility_self_serveportal_300019.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2191181303ffc18b52fe2170f010ad1ba21af7f3658ee2208c259f50b5dc3f66
description: Service administrators, and prospective and current utility customers are common types of Utility Self Service Portal users. Learn more about the recommended permissions for these users.
products:
  - Energy and Utilities
release: "264"
---
# Configure Permissions for Utility Self Service Portal Users

Service administrators, and prospective and current utility customers are common types of Utility Self Service Portal users. Learn more about the recommended permissions for these users.

This table provides a detailed mapping of common personas in Utility Self Service Portal along with their recommended permissions. The table lists energy-specific permission sets along with the common permission sets, such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&type=5&language=en_US) and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_licenses_for_cme.htm&type=5&language=en_US).

Before you begin, ensure that you have the **Energy & Utilities Base Service** license assigned.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e52">
            <p style="margin-bottom:0;">Customer Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e58">
            <p style="margin-bottom:0;">Sample Permission Set Group</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e64">
            <p style="margin-bottom:0;">Sample Permission Sets</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Customer Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e52 ">
            <p style="margin-bottom:0;">Guest User (prospective utility customer)</p>
          </td>

          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e58 ">&nbsp;</td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e64 ">
            <ul>
              <li>
                <p> Omnistudio Designer</p>
              </li>

              <li>
                <p>EnergySelfServiceGuestUser</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Customer Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e52 ">
            <p style="margin-bottom:0;">Existing Utility Customer</p>
          </td>

          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e58 ">
            <p style="margin-bottom:0;">Self_Service_Portal_PSG</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e64 ">
            <p style="margin-bottom:0;">EnergySelfServiceCCUser</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Check with a Salesforce implementation partner, or Salesforce security model expert for advice on sharing settings for your guest site user. For example, site guest users sometimes need read access to these objects:

- Omni Process
- Omni UI Card
- Omni Data Transformation

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e151">
            <p style="margin-bottom:0;">Administrator User</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e157">
            <p style="margin-bottom:0;">Managed Permission Set</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e163">
            <p style="margin-bottom:0;">Sample Permission Set Group</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89067e169">
            <p style="margin-bottom:0;">Sample Permission Sets</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Administrator User" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e151 ">
            <p style="margin-bottom:0;">Service Administrator</p>
          </td>

          <td data-label="Managed Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e157 ">
            <p style="margin-bottom:0;">EAndUCloudServiceRuntime</p>
          </td>

          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e163 ">
            <p style="margin-bottom:0;">Self_Service_Portal_PSG</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d89067e169 ">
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
                <p>SFI OmniObjects Permissions - Admin (For Omni objects on Manage Package) OR Omnistudio Admin (For OS enabled Org)</p>
              </li>

              <li>
                <p>DocGen:Runtime:All</p>
              </li>

              <li>
                <p>DocGen:Design:All</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## See Also

- [What are Permission Set Licenses, Permission Set Groups, and Permission Sets?](https://help.salesforce.com/s/articleView?id=ind.comms_t_what_are_permission_set_licensespermission_set_groupsand_permissionsets__243129.htm&language=en_US&type=5)
- [Energy & Utilities Cloud Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_energyutilities_cloud_permission_set_licenses_and_permissionsets_245626.htm&language=en_US&type=5)