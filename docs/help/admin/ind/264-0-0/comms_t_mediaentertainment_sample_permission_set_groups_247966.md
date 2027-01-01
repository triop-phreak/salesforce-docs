---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e3508becfb14189f4e7ca3ba312bc5f3daa846bc6808ea642ee7e1deb649a6
title: Media & Entertainment Sample Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mediaentertainment_sample_permission_set_groups_247966.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_sample_permission_set_groups_247966.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b795feecdd0eae56d272594343011c2617c571bbcef4fbdae96edc2c7d34c0a0
description: After you have installed the Winter '22 package, and have the managed package licenses and managed permission sets in place, deploy the sample permission set groups for the application persona that you want to create.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Media & Entertainment Sample Permission Set Groups

After you have installed the Winter '22 package, and have the managed package licenses and managed permission sets in place, deploy the sample permission set groups for the application persona that you want to create.

Here is the list of permission set groups for Media Cloud application personas.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Media &amp; Entertainment Sample Permission Set Groups">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113379e42">
              <p style="margin-bottom:0;">Application Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113379e48">
              <p style="margin-bottom:0;">Sample Permission Set Groups</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113379e54">
              <p style="margin-bottom:0;">Included Sample Permission Sets</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113379e60">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e42 ">
              <p style="margin-bottom:0;"> Advertising Sales Management </p>
            </td>

            <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e48 ">
              <p style="margin-bottom:0;">Advertising Sales Management Sales Representative Group</p>
            </td>

            <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e54 ">
              <ul>
                <li>
                  <p>Media:ASM:SalesRep</p>
                </li>

                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>CLMIns DocuSign Runtime All WNM</p>
                </li>

                <li>
                  <p>CLMInd Runtime All WNM</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e60 ">
              <p style="margin-bottom:0;">Allows the Sales representative to set up and manage Advertising Sales Management metadata, create opportunities, and initiate the docgen process once the Media Plan is created.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e42 ">
              <p style="margin-bottom:0;"> Advertising Sales Management </p>
            </td>

            <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e48 ">
              <p style="margin-bottom:0;">Advertising Sales Management Advertising Operator Group</p>
            </td>

            <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e54 ">
              <ul>
                <li>
                  <p>Media:ASM:AdOps</p>
                </li>

                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CartOperations</p>
                </li>

                <li>
                  <p>OM View Decomposition Run</p>
                </li>

                <li>
                  <p>OM View OrchestrationPlan Run</p>
                </li>

                <li>
                  <p>OM View OrchestrationItem Run</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e60 ">
              <p style="margin-bottom:0;">Allows Ad Ops to view and manage the Orchestration flow with the Ad Server.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e42 ">
              <p style="margin-bottom:0;"> Advertising Sales Management </p>
            </td>

            <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e48 ">
              <p style="margin-bottom:0;">Advertising Sales Management Media Planner Group</p>
            </td>

            <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e54 ">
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
                  <p>CPQ:Runtime:ViewandApplyDiscounts</p>
                </li>

                <li>
                  <p>EPC:ReadOnly:All</p>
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

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e60 ">
              <p style="margin-bottom:0;">Allows the media planner to create or modify a Media Plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e42 ">
              <p style="margin-bottom:0;"> Subscriber Lifecycle Management </p>
            </td>

            <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e48 ">
              <p style="margin-bottom:0;">sfi_Media_SLM_GuestUser_PS_Group</p>
            </td>

            <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e54 ">
              <p style="margin-bottom:0;">Media:SLMRuntime:Guestuser</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e60 ">
              <p style="margin-bottom:0;">Allows the guest user to browse the catalog, and set up the account and payment details for a purchase.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e42 ">
              <p style="margin-bottom:0;"> Subscriber Lifecycle Management </p>
            </td>

            <td data-label="Sample Permission Set Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e48 ">
              <p style="margin-bottom:0;">sfi_Media_SLM_CSR_PS_Group</p>
            </td>

            <td data-label="Included Sample Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e54 ">
              <ul>
                <li>
                  <p>Base:Runtime:ReadOnly</p>
                </li>

                <li>
                  <p>Base:Runtime:ViewAndManageBillPayment</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CPQCartUI</p>
                </li>

                <li>
                  <p>CPQ:Runtime:CartOperations</p>
                </li>

                <li>
                  <p>CPQ:Runtime:InvokeOdinNotification</p>
                </li>

                <li>
                  <p>CPQ:Runtime:ViewAndApplyDiscounts</p>
                </li>

                <li>
                  <p>Media:SLM:Runtime:CSR</p>
                </li>

                <li>
                  <p>XOMExecuteDecompositionRun</p>
                </li>

                <li>
                  <p>XOMManageOrchestrationItemRun</p>
                </li>

                <li>
                  <p>XOMUpdateFulfilmentRun</p>
                </li>

                <li>
                  <p>XOMViewDecompositionRun</p>
                </li>

                <li>
                  <p>XOMViewOrchestrationPlanRun</p>
                </li>

                <li>
                  <p>XOMViewTechnicalInventoryRun</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d113379e60 ">
              <p style="margin-bottom:0;">Allows the Customer Service Representative or the sales agent to perform runtime tasks for subscribers.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about how to deploy permission sets, see [Deploy Sample Permission Sets and Permission Set Groups.](https://help.salesforce.com/s/articleView?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&release=264.0.0&type=5 "You can optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access for your cloud. You can use permission set groups with both types of CME licenses - managed package licenses and permission set licenses.")