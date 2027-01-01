---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88983ee6aeb9f4a8239fe67d756e1f770572c94a0913cbe7f1142f3deb0efad9
title: "Subagent: Travel Notification Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_bank_ser_asst_topic_travel_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_bank_ser_asst_topic_travel_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73fd8d89fbee609078b563859d2540530d5aa10a347ed8b721beb47af9227dee
description: Record a customer’s travel plans to ensure uninterrupted access to their banking services. The subagent collects travel details (dates, destinations, contact information) and creates a case for travel notification.
products:
  - Financial Services
release: "264"
---
# Subagent: Travel Notification Request

Record a customer’s travel plans to ensure uninterrupted access to their banking services. The subagent collects travel details (dates, destinations, contact information) and creates a case for travel notification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178284e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">To configure travel notification request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p>Omnistudio Admin</p>
            <p>AND</p>
            <p>Unified Catalog Admin</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Context Service Admin</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">To use travel notification request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">To use and manage travel notification request subagent as catalog items for Experience Cloud Site and Third-Party Websites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">
            <p style="margin-bottom:0;">Unified Catalog Community User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178284e67 ">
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

            <td class="slds-cell-wrap" style="vertical-align:top;">TravelNotificationRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for Account</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_travel_notification.htm&amp;language=en_US" target="_blank">Create Case for Travel Notification</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_set_verfd_con_bankng_ser_asst.htm&amp;language=en_US" target="_blank">Set Contact Id for Service Representative Agent
                  on Messaging Session</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Notify Travel Plans Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Notify Travel Plans Service Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "I'm traveling to Europe next week and want to notify you about my trip"
- "Can you set up a travel alert for my upcoming vacation to Japan?"