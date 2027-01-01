---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fedb82cd2719b3fd5419ff2e6554958ba5a15ce762629f3a7b4faff73117210
title: "Subagent: Travel Notification Request"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_cust_asst_topic_travel_notif.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_cust_asst_topic_travel_notif.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fc30d699a804699270453465a698027bd74a4504ce56d0e1d2ce3a13816e006
description: Record a customer’s travel plans to ensure uninterrupted access to their banking services. The subagent collects travel details (dates, destinations, contact information) and creates relevant cases for seamless service.
products:
  - Financial Services
release: "264"
---
# Subagent: Travel Notification Request

Record a customer’s travel plans to ensure uninterrupted access to their banking services. The subagent collects travel details (dates, destinations, contact information) and creates relevant cases for seamless service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d336127e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">To configure travel notification request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">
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
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">To use travel notification request subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">
            <p>Financial Services Cloud Extension OR FSC Service</p>
            <p>AND</p>
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Omnistudio User</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">To let agent use and manage travel notification request subagent as catalog items for
            Whatsapp and Voice:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">Unified Catalog Agent</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">To use and manage travel notification request subagent as catalog items for Community
            Portal and Third-Party Websites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">Unified Catalog Community User</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336127e70 ">Agentforce Service Agent User</td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">TravelNotificationRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_topic_config.htm&amp;language=en_US" target="_blank">Get Topic Config</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_acc_card_details.htm&amp;language=en_US" target="_blank">Get Card Details for Account</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_travel_notification.htm&amp;language=en_US" target="_blank">Create Case for Travel Notification</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="fsc_agent_ser_cust_asst_topic_travel_notif__ul_x4w_vsw_rfc"><!-- --></a>
              <ul id="fsc_agent_ser_cust_asst_topic_travel_notif__ul_x4w_vsw_rfc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&amp;language=en_US" target="_blank">Unified Catalog User Permissions for Notify Travel Plans
                    Service Process</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_cmn_setup_config_svc_proc_uc.htm&amp;language=en_US" target="_blank">Setup and Configuration for Notify Travel Plans Service
                    Process in Unified Catalog</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "I'm traveling to Europe next week and want to notify you about my trip"
- “Can you set up a travel alert for my upcoming vacation to Japan?”