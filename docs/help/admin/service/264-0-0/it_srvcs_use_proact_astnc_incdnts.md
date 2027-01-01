---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c7fa48ea418efb7379602d392fa63eba4c2927697a727988107cb1be538a628
title: Use Proactive Assistance Actions on IT Service Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_proact_astnc_incdnts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_proact_astnc_incdnts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b25d894e0170737f85936f780bcfc9078a4ebaef30926c5511daaf99b81e6c
description: IT teams use the Proactive Assistance card on an incident or problem or risk page to review actions. They can refresh actions as required.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Use Proactive Assistance Actions on IT Service Records

IT teams use the Proactive Assistance card on an incident or problem or risk page to review actions. They can refresh actions as required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133545e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133545e70 ">To use proactive assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133545e70 ">
              <ul>
                <li>Use Proactive Actions for IT Services </li>

                <li>Service Planner User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Incidents** or **Problems**or **Risk**.
2. Open an incident or problem record.
    
    If the record isn't resolved or closed, the proactive actions component shows all the actions that were triggered when the record was created.
3. On the record, expand each action section on the Proactive Assistance card.
4. Review the detailed analysis to understand the insights from the record.
5. Refresh the agent actions for the latest information on these actions.
    
    - Summarize record
    - Propose resolution summary
    - Create record root cause summary
    - Create service plan
6. Use the feedback icons to provide feedback on the suggested information for each action.
    
    If there is insufficient data to run a proactive action, the user is notified.

![Proactive Assistance for an Incident](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_proact_assistnce.png)