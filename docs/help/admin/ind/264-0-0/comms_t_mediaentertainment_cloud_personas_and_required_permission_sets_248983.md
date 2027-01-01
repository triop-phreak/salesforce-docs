---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9de4479513d7edb587231fe4c651c6ea2d02682a569b33c232c72ea76d646b44
title: Media & Entertainment Cloud Personas and Required Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mediaentertainment_cloud_personas_and_required_permission_sets_248983.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_cloud_personas_and_required_permission_sets_248983.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ef9a6c052557ac4f877f1e5684caba55a2a4239b0a3026c2ad6d608c3c3521
description: Advertising Sales Management provides sample personas to enable you to fully experience the features and functionality of the Advertising Sales Management application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Media & Entertainment Cloud Personas and Required Permission Sets

Advertising Sales Management provides sample personas to enable you to fully experience the features and functionality of the Advertising Sales Management application.

To define a persona, you need to assign an org user with the necessary set of permissions. There are two types of permissions required for each persona:

- Managed permissions sets, and
- Sample permission sets or permission set groups

When you install the CME managed package, the managed permission sets are automatically added to your org depending on your cloud license. For example, for the Media & Entertainment Cloud, Media-specific managed permission sets are added. To learn more about Media-specific licenses, permission sets, and permission set groups, see [Media & Entertainment Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_247865.htm&language=en_US).

The sample permission set groups list the minimum permissions required by a persona to access application components. These sample permission sets provide objects, classes, and page access that can be used in conjugation with the Media & Entertainment Cloud permission set licenses and managed permission sets when defining personas. You can view object-level permissions for each sample permission set in [Media & Entertainment Sample Permission Sets and Permission Set Groups Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_sample_permission_sets_and_permission_set_groupsreference_247948.htm&language=en_US).

The following table provides a detailed mapping of the high-level Media & Entertainment Cloud personas with the required managed permission sets and sample permission sets. For the list of personas and the required permissions for specific Media & Entertainment apps, see [Advertising Sales Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.media_asm_personas_and_required_permission_sets.htm&language=en_US) and [Subscriber Lifecycle Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.media_slm_personas_and_required_permission_sets.htm&language=en_US).

The following table lists Media-specific permission sets along with the common permission sets such as [CPQ, EPC, DC, and OM Permission Set Licenses and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpqepcdcand_om_permission_set_licenses_and_permission_sets_250676.htm&language=en_US) and [CLM and DocGen Permission Set Licenses and Permission Sets for CME](https://help.salesforce.com/s/articleView?id=ind.comms_clm_and_docgen_permission_set_licenses_for_cme.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Media &amp; Entertainment Cloud Personas and Required Permission Sets">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378914e92">
            <p style="margin-bottom:0;">Persona</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378914e98">
            <p style="margin-bottom:0;">Managed Permission Sets</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378914e104">
            <p style="margin-bottom:0;">Sample Permission Set Groups</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378914e110">
            <p style="margin-bottom:0;">Sample Permission Sets</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e92 ">
            <p style="margin-bottom:0;">Service Agent</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e98 ">
            <ul>
              <li>
                <p>AdSalesRuntime</p>
              </li>

              <li>
                <p>ContractMgmtIndCmeRuntimeUser</p>
              </li>

              <li>
                <p>DocGenIndCmeRuntimeUser</p>
              </li>

              <li>
                <p>MediaCloudBaseRuntime</p>
              </li>

              <li>
                <p>MediaCloudPlusRuntime</p>
              </li>

              <li>
                <p>MediaCloudRuntime</p>
              </li>

              <li>
                <p>OmniStudioUser</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e104 ">
            <ul>
              <li>
                <p>SFI_MediaGrowthUser</p>
              </li>

              <li>
                <p>SFI_MediaAdvancedUser</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e110 ">
            <ul>
              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>Base:Runtime:ViewAndManageBillPayment</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e92 ">
            <p style="margin-bottom:0;">Administrator or Designer</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e98 ">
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
                <p>MediaCloudPlusRuntime</p>
              </li>

              <li>
                <p>MediaCloudRuntime</p>
              </li>

              <li>
                <p>OmniStudioAdmin</p>
              </li>

              <li>
                <p>OmniStudioUser</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e104 ">
            <ul>
              <li>
                <p>SFI_MediaGrowthAdmin</p>
              </li>

              <li>
                <p>SFI_MediaAdvancedAdmin</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e110 ">
            <ul>
              <li>
                <p>Base:Runtime:ReadOnly</p>
              </li>

              <li>
                <p>Base:Runtime:ViewAndManageBillPayment</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e92 ">
            <p style="margin-bottom:0;">Customer</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e98 ">
            <ul>
              <li>
                <p>DocGenIndCmeRuntimeCCUser</p>
              </li>

              <li>
                <p>MediaCloudBaseRuntime</p>
              </li>

              <li>
                <p>MediaCloudCCRuntime</p>
              </li>

              <li>
                <p>MediaCloudPlusCCRuntime</p>
              </li>

              <li>
                <p>OmniStudio Runtime for Communities</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e104 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e110 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e92 ">
            <p style="margin-bottom:0;">Partner</p>
          </td>

          <td data-label="Managed Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e98 ">
            <ul>
              <li>
                <p>ContractMgmtIndCmeRuntimePCUser</p>
              </li>

              <li>
                <p>DocGenIndCmeRuntimeCCUser</p>
              </li>

              <li>
                <p>MediaCloudBaseRuntime</p>
              </li>

              <li>
                <p>MediaCloudPlusPCRuntime</p>
              </li>

              <li>
                <p>OmniStudio Runtime for Communities</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e104 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d378914e110 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
      </tbody>
    </table>