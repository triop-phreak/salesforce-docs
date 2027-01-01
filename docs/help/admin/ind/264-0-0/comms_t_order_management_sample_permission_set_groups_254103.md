---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c709db64974b00fedfcf5499fa0e05bcf0ceec8024a406ef4bd59103cb1c5c2
title: Order Management Sample Permission Set Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_sample_permission_set_groups_254103.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_sample_permission_set_groups_254103.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba16feb6758a45ed6b235ae6ba2f3fe2b8c618b1b9314098b63f8843999fe0a
description: Industries Order Management permission set groups contain various bundles of permission sets and offer tailored access to functionality based on the user type or persona.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Order Management Sample Permission Set Groups

Industries Order Management permission set groups contain various bundles of permission sets and offer tailored access to functionality based on the user type or persona.

For information about downloading the permission sets, see [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&release=264.0.0&type=5 "You can optionally deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and page access for your cloud. You can use permission set groups with both types of CME licenses - managed package licenses and permission set licenses.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For some Order Management permission sets and permission set groups, you'll need to configure additional settings. [See Settings for Order Management Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleView?id=ind.comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.htm&language=en_US).

The table shows the permission set groups and the permission sets they contain.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296855e56">
            <p style="margin-bottom:0;">Sample Permission Set Group</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296855e62">
            <p style="margin-bottom:0;">Sample Permission Set</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296855e68">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e56 ">
            <p style="margin-bottom:0;">SFI_OMAdmin</p>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e62 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_access_omplusadministration_run_255060.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to the Order Management Plus Administration page.">OM Access OMPlusAdministration Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_execute_healthcheck_run_255088.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to run and view the Service Level Health Check in Industries Order Management Plus.">OM Execute HealthCheck Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_execute_query_run_255105.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to query the Industries Order Management Plus production database and view the execution plans.">OM Execute Query Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_execute_adminjobs_run_254204.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to execute Administration Jobs in Industries Order Management.">OM Execute AdminJobs Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_synchronise_catalogue_run_255027.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to execute Catalogue Synchronization in Industries Order Management Plus.">OM Synchronise Catalogue Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_manage_encryptionkeys_design_255046.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to setup and manage encryption keys in Industries Order Management Plus.">OM Manage EncryptionKeys Design</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_manage_externalcredentials_design_255071.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to set up login credentials to external systems in Industries Order Management Plus.">OM Manage ExternalCredentials Design</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_access_omplusui_run_255053.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to run time information available in Industries Order Management Plus.">OM Access OMPlusUI RunOM</a>
                </p>
              </li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e68 ">
            <p>Groups permission sets based on OM Admin user job functions, such as managing the OM application set up, monitoring daily runtime health of the application, etc.</p>
            <p>The user profile of the user assigned this permission set group needs to have access to Apex Class: vlocity_cmt__ITrigger</p>
            <p style="margin-bottom:0;">The OM Execute AdminJobs Run permission set needs additional settings to be configured. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.htm&amp;language=en_US" target="_blank">Settings for Order Management Permission Sets and Permission Set Groups</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e56 ">
            <p style="margin-bottom:0;">SFI_OMDesigner</p>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e62 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_decompositionrelationship_design_254484.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to create and edit Decomposition Relationships between Products in Industries Order Management.">OM Configure DecompositionRelationship Design </a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_orchestration_design_254520.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to Orchestration Scenarios, Orchestration Plan Definitions, Orchestration Items, and Orchestration Dependency Definitions in Industries Order Management.">OM Configure Orchestration Design</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_manualqueue_design_254705.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to Manual Queue functionality, as well as Orchestration Item and Orchestration Plan Definitions in Industries Order Management.">OM Configure ManualQueue Design</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_xom_configure_fulfilment_diagram.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to Fulfillment Diagrams in Industries Order Management.">XOM Configure Fulfilment Diagram</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_orchestrationitem_design_254564.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to multiple pieces of functionality in Industries Order Management, including the ability to create and edit Orchestration Item Definitions, Integration Retry Policies, Manual Queue Assignment Rules, and more.">OM Configure OrchestrationItem Design</a>
                </p>
              </li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e68 ">
            <p style="margin-bottom:0;">Groups permission sets based on OM Designer user job functions, such as configuring the technical catalog, Orchestration Plan and Scenario Definitions, and testing order fulfillment flows for sales orders.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e56 ">
            <p style="margin-bottom:0;">SFI_OMRuntimeUser</p>
          </td>

          <td data-label="Sample Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e62 ">
            <ul>
              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_update_fulfilment_run_254770.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to edit Orders, Order Items, Fulfillment Requests, and Fulfillment Request Lines in Industries Order Management.">OM Update Fulfilment Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_view_decomposition_run_254674.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to view decomposition runs in Industries Order Management.">OM View Decomposition Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_view_orchestrationplan_run_254814.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to view Orchestration Plans in Industries Order Management.">OM View OrchestrationPlan Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_view_technical_inventory_run_254993.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to view technical inventory and assets in Industries Order Management.">OM View Technical Inventory Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_manage_orchestrationitem_run_254857.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to view, manage, and execute Orchestration Items in Industries Order Management.">OM Manage OrchestrationItem Run</a>
                </p>
              </li>

              <li>
                <p>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_om_execute_decomposition_run_254972.htm&amp;release=264.0.0&amp;type=5" title="This permission set provides access to decompose an order in Industries Order Management.">OM Execute Decomposition Run</a>
                </p>
              </li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d296855e68 ">
            <p>Groups permission sets based on OM Runtime user job functions, such as monitoring the order fulfillment process, managing manual queues and tasks, resolving fallouts, and executing manual tasks.</p>
            <p style="margin-bottom:0;">The SFI_OMRuntimeUser permission set group needs additional settings to be enabled. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_settings_for_order_management_permission_sets_and_permission_set_groups_240769.htm&amp;language=en_US" target="_blank">Settings for Order Management Permission Sets and Permission Set Groups</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>