---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c3297f7c3fec0f963a028a03c0b1a822d47c74961b1c2d30bc40efd78ecfdb
title: Configure Permissions for Advertising Sales Management Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_personas_and_required_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_personas_and_required_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58f3504495b4662c4fd180510fd9ef4ed41017198914f4dcc00aac654e39f440
description: Administrators, Sales Representatives. Ad Operations, and Media Planners are common types of Advertising Sales Management users. Learn about the recommended permissions for these users.
products:
  - Media
release: "264"
---
# Configure Permissions for Advertising Sales Management Users

Administrators, Sales Representatives. Ad Operations, and Media Planners are common types of Advertising Sales Management users. Learn about the recommended permissions for these users.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

There are three types of permissions for Advertising Sales Management users:

- Managed permissions sets
- Sample permission sets
- Permission set groups

When you install the CME managed package, the managed permission sets are automatically added to your org depending on your cloud license. For example, for the Media & Entertainment Cloud, Media specific managed permission sets are added. To learn more about Media specific licenses, permission sets, and permission set groups, see [Media & Entertainment Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_and_permission_sets_247854.htm&type=5&language=en_US).

The sample permission set groups list the minimum permissions required by a user persona to access application components. These sample permission sets provide objects, classes, and page access that can be used in conjugation with the Media & Entertainment Cloud permission set licenses and managed permission sets when configuring user permissions. View object-level permissions for each sample permission set in [Media & Entertainment Sample Permission Sets and Permission Set Groups Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_sample_permission_sets_and_permission_set_groupsreference_247948.htm&type=5&language=en_US).

The following table provides a detailed mapping of common user personas with their recommended permissions. The table lists permission sets specific to Advertising Sales Management along with the common permission sets such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&language=en_US&release=1.0.1&type=5) and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_t_clm_and_docgen_permission_set_licenses_and_permission_sets_for_cme_249117.htm&language=en_US&release=1.0.1&type=5). For general Media & Entertainment Cloud personas and the required permission sets, see [Media & Entertainment Cloud Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_cloud_personas_and_required_permission_sets_248983.htm&language=en_US&release=1.0.1&type=5).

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84013e148">
            <p style="margin-bottom:0;">User Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84013e154">
            <p style="margin-bottom:0;">Managed Permission Sets</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84013e160">
            <p style="margin-bottom:0;">Sample Permission Set Groups</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84013e166">
            <p style="margin-bottom:0;">Sample Permission Sets</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84013e172">Additional Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e148 ">
            <p style="margin-bottom:0;">Administrator or Designer</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e154 ">
            <ul>
              <li>
                <p>DocGenIndCmeDesignerUser</p>
              </li>

              <li>
                <p>DocGenIndCmeRuntimeUser</p>
              </li>

              <li>
                <p>MediaCloudBaseRuntime</p>
              </li>

              <li>
                <p>MediaCloudPlus Runtime</p>
              </li>

              <li>
                <p>MediaCloud Runtime</p>
              </li>

              <li>
                <p>OmniStudio Admin</p>
              </li>

              <li>
                <p>OmniStudio User</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e160 ">
            <ul>
              <li>
                <p>SFI_MediaGrowthAdmin</p>
              </li>

              <li>
                <p>SFI_MediaAdvancedAdmin</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e166 ">
            <ul>
              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>Base:Runtime:ViewAndManageBillPayment</p>
              </li>

            </ul>
          </td>

          <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e172 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e148 ">
            <p style="margin-bottom:0;">Sales Representative</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e154 ">
            <ul>
              <li>
                <p>Media Cloud Base User</p>
              </li>

              <li>
                <p>OmniStudio User</p>
              </li>

              <li>
                <p>Rule Engine Runtime</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e160 ">
            <p style="margin-bottom:0;">sfi_Media_ASM_SalesRep_PS_Group</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e166 ">
            <ul>
              <li>
                <p>Media:ASM:SalesRep</p>
              </li>

              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>CLMInd DocuSign Runtime All WNM</p>
              </li>

              <li>
                <p>CLMInd Runtime All WNM</p>
              </li>

            </ul>
          </td>

          <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e172 ">
            <p>Assign Read access to these objects:</p>
            <ul>
              <li>
                <p>Ad Server</p>
              </li>
              <li>
                <p>Vlocity DataRaptor Batch Queue</p>
              </li>
              <li>
                <p>Vlocity DataRaptor Bundles</p>
              </li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e148 ">
            <p style="margin-bottom:0;">Ad Ops</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e154 ">
            <ul>
              <li>
                <p>Media Cloud Base User</p>
              </li>

              <li>
                <p>OmniStudio User</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e160 ">
            <p style="margin-bottom:0;">sfi_Media_ASM_AdOps_PS_Group</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e166 ">
            <p>OM View Decomposition Run</p>
            <ul>
              <li>
                <p>Media:ASM:AdOps</p>
              </li>

              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>OM View OrchestrationPlan Run</p>
              </li>

              <li>
                <p>OM Manage OrchestrationItem Run</p>
              </li>

            </ul>
          </td>

          <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e172 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e148 ">
            <p style="margin-bottom:0;">Media Planner</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e154 ">
            <ul>
              <li>
                <p>Media Cloud Base User</p>
              </li>

              <li>
                <p>OmniStudio User</p>
              </li>

              <li>
                <p>Rule Engine Runtime</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e160 ">
            <p style="margin-bottom:0;">sfi_Media_ASM_Runtime_MediaPlanner_PS_Group</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e166 ">
            <p>EPC:ReadOnly:All</p>
            <ul>
              <li>
                <p>Media:ASM:Runtime:Media_Planner</p>
              </li>

              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>CPQ:Runtime:CPQCartUI</p>
              </li>

              <li>
                <p>CPQ:Runtime:CartOperations</p>
              </li>

              <li>
                <p>CPQ:Runtime:ViewAndApplyDiscounts</p>
              </li>

              <li>
                <p>OM Update Fulfilment Run</p>
              </li>

              <li>
                <p>OM View Decomposition Run</p>
              </li>

              <li>
                <p>OM View OrchestrationPlan Run</p>
              </li>

              <li>
                <p>OM View Technical Inventory Run</p>
              </li>

              <li>
                <p>OmniStudio:User</p>
              </li>

            </ul>
          </td>

          <td data-label="Additional Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d84013e172 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>