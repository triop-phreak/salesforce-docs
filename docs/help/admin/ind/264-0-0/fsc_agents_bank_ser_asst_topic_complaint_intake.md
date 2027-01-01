---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8244a0bb3e0e1fb4f51ab06729fb28cb1e0f774db525522a7543fa1341653d4
title: "Subagent: Complaint Intake Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_complaint_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_complaint_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f254eb0d54bf5efe71b5ba0eab6f0154fbb23728d65135055c84eb83e208bc35
description: Helps customers submit complaints about products or services. Guides the customer to identify their product and financial account, select the appropriate complaint type and subtype, and create the case request.
products:
  - Financial Services
release: "264"
---
# Subagent: Complaint Intake Request

Helps customers submit complaints about products or services. Guides the customer to identify their product and financial account, select the appropriate complaint type and subtype, and create the case request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d310374e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">To configure complaint intake request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">To use complaint intake request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Salesforce Foundations Standard permission set</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310374e67 ">
            <p style="margin-bottom:0;">Agentforce Service Agent User</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ComplaintIntakeRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_picklist_values.htm&amp;language=en_US" target="_blank">Get Picklist Values</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_fin_acc_complaint.htm&amp;language=en_US" target="_blank">Get Financial Accounts for Complaint</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_complaint_types.htm&amp;language=en_US" target="_blank">Get Complaint Types</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_complaint_subtypes.htm&amp;language=en_US" target="_blank">Get Complaint Subtypes</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_complaint_intake.htm&amp;language=en_US" target="_blank">Create Case for Complaint Intake</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Complaint Intake Request Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Complaint Intake Request Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "File a complaint about my checking account"
- "Raise a grievance about a recent service experience"