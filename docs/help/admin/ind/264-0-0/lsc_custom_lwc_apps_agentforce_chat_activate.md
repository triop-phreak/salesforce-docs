---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb847d002abf8eac063d5c047a62a5413121746bd3b42b736a819f22003bf9a3
title: Activate the Custom Lightning Type for Agentforce Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_agentforce_chat_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_agentforce_chat_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0df96861737bf5e42761e194f4597b5287012724636f5dec91857ccaa8d8585
description: After you deploy your custom Lightning type bundle and Lightning Web Components (LWC), update the agent action to use the custom type. This update makes sure that the component renders in the Agentforce chat window on the mobile app.
products:
  - Life Sciences
release: "264"
---
# Activate the Custom Lightning Type for Agentforce Mobile

After you deploy your custom Lightning type bundle and Lightning Web Components (LWC), update the agent action to use the custom type. This update makes sure that the component renders in the Agentforce chat window on the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252665e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252665e68 ">Configure Agentforce actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252665e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find **Agentforce Assets** in the Quick Find box, then select **Actions**. Open the agent action that you want to customize.
2. Change the output type from the Apex class to the custom Lightning type that you deployed.
3. Save your changes.