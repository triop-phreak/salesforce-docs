---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3d989e51dc8cbacb93213bba63464014763dfa20d942acfe8074df4b5dc920
title: Set Up a Financial Service Process in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_unified_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_unified_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16eaf58515f6ffc67671e6e8186f36c229e8168092d4439508426d6bb201a10a
description: Enable case creation for your Banking Service Assistant subagents by installing and activating financial service process templates in Unified Catalog to support customer requests.
products:
  - Financial Services
release: "264"
---
# Set Up a Financial Service Process in Unified Catalog

Enable case creation for your Banking Service Assistant subagents by installing and activating financial service process templates in Unified Catalog to support customer requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission" summary="User Permissions Needed">
        <caption>User Permissions Needed</caption>
        <colgroup>
          <col style="width:60%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116653e72">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116653e75">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e72 ">Set up Unified Catalog and install service process templates</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e75 ">Unified Catalog Admin</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e72 ">To install and activate service catalog templates</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e75 ">Manage Unified Catalog</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e72 ">Create context definitions</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d116653e75 ">
              <p>Unified Catalog Admin </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign the [Unified Catalog User Permissions for Financial Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&language=en_US).
2. Clone the intake OmniScripts and fulfillment flow orchestrators before you install the service process template. The installation process links to these components by their API names. See [Prepare the Components Required for Your Service Process Setup](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_prep_cmpnts.htm&language=en_US).
3. For Transfer Funds to Own Account and Transaction Dispute, install the templates after you [Configure Context Service Definitions for Service Processes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cntxt_svc_defn_ucm.htm&language=en_US).
4. To process transfers in different currencies, [turn on Multiple Currencies for the Transfer Funds to Own Account Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_multiple_crncy_.htm&language=en_US).
5. [Install a Service Process Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_install_template.htm&language=en_US) for each case to generate your service process record, and capture the unique Product ID.
6. Link your newly generated Product ID back to the OmniScript's underlying Integration Procedure, ensuring submitted requests create Case records for the correct service. See [Connect the Service Process ID to the Intake Form](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_id_omniscript.htm&language=en_US).
7. [Update the Service Process Fulfillment Flow Orchestrator](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_updt_flow_orch.htm&language=en_US) to replace the default variable in the flow orchestrator's entry conditions with your active Product ID.
8. [Activate Your Service Process](https://help.salesforce.com/s/articleView?id=ind.uc_activate_your_service_process.htm&language=en_US) to make it available for user requests.

#### See Also

- [Setup and Configuration for Financial Service Processes in Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&language=en_US)