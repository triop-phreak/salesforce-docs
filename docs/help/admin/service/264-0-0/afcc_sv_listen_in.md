---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94529dd0c0044f500ab960ffec6338a2f44627eb6b85ee6d827d337ec97b6bb5
title: Listen In to a Voice Call in Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_listen_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_listen_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58c8ce44b6caac453e14c886d0b3fad3ad0ba43080da08fa1d507249778dda6
description: To improve a contact center’s call handling, supervisors can listen in to any ongoing call from Command Center for Service. They can listen to only one call at a time. When a supervisor listens in to the call, the rep is notified in the chat transcript, but the customer isn’t.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Listen In to a Voice Call in Salesforce Voice

To improve a contact center’s call handling, supervisors can listen in to any ongoing call from Command Center for Service. They can listen to only one call at a time. When a supervisor listens in to the call, the rep is notified in the chat transcript, but the customer isn’t.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143295e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143295e70 ">To open Command Center for Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143295e70 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set.</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d143295e70 ">To listen in to a voice call:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143295e70 ">
              <p style="margin-bottom:0;">Agentforce Contact Center Supervisor (Salesforce Voice) permission set. </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143295e70 ">OR</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143295e70 ">Supervisor Sales Contact Center Rep permission set</td>

          </tr>
        </tbody>
      </table>

To listen in to voice calls, contact center supervisors must have view access to reps’ Voice Call records.

1. From the app launcher, open Command Center for Service.
2. From the Service Reps tab, expand a call, and click **Monitor**.
    
    ![Click Monitor to listen in to a call.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_monitor_call.png)
3. To monitor a call, click **Listen In**.

#### See Also

- [Enable Listen In for Agentforce Contact Center Supervisors](https://help.salesforce.com/s/articleView?id=service.afcc_sv_enable_listen_in.htm&type=5&language=en_US)