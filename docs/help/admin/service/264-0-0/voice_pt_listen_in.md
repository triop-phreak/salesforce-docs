---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71b0e2f649dcfe90e9f585be889ce2f0a56e2ff6504d7de9c7f4b5ae20a3548b
title: Listen In to a Voice Call
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_pt_listen_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_pt_listen_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c256a6c3b1d7f311b9777786cc2db1d6da7ac368dc5753229a4ff678d00d5d5a
description: To improve a contact center’s call handling, supervisors can listen in to any ongoing call from Command Center for Service. They can listen to only one call at a time. When a supervisor listens in to the call, the rep is notified in the chat transcript, but the customer isn’t.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Listen In to a Voice Call

To improve a contact center’s call handling, supervisors can listen in to any ongoing call from Command Center for Service. They can listen to only one call at a time. When a supervisor listens in to the call, the rep is notified in the chat transcript, but the customer isn’t.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150329e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">To open Command Center for Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">Salesforce Voice Contact Center Supervisor</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">To listen in to a voice call:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">
              <p>Salesforce Voice Contact Center Rep (Partner Telephony) OR Salesforce Voice Contact Center Rep</p>
              <p>AND</p>
              <p>Salesforce Voice Contact Center Supervisor</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Voice Contact Center Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150329e75 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

A contact center supervisor is a user who has the Salesforce Voice Contact Center Supervisor permission set assigned to them in Salesforce. Contact center supervisors must have view access to all instances of the Voice Call record before they can listen in to voice calls.

1. To let contact center supervisors listen in to voice calls, configure their security profile in Amazon Connect.
    1. From Amazon Connect, go to [Manage users](https://docs.aws.amazon.com/connect/latest/adminguide/manage-users.html), and then [Security profiles](https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html).
    2. To add Listen In capabilities, reuse a [security profile](https://docs.aws.amazon.com/connect/latest/adminguide/update-security-profiles.html) or [create another one](https://docs.aws.amazon.com/connect/latest/adminguide/create-security-profile.html). Assign this profile the [permissions to monitor live conversations](https://docs.aws.amazon.com/connect/latest/adminguide/monitor-conversations-permissions.html).
    3. To prevent Salesforce Voice users from being redirected to Amazon Connect to listen to voice calls, [turn on Enable Multi-Party Calls and Enhanced Monitoring](https://docs.aws.amazon.com/connect/latest/adminguide/monitor-barge.html).
    4. Assign this security profile to the contact center supervisor.
2. Open Command Center for Service.
3. From the Service Reps tab, expand a call, and click **Monitor**.
    
    ![Monitor action highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_monitor_call.png)
4. To monitor a call from Amazon Connect, click **Listen on AWS**. To monitor a call from Command Center for Service, click **Listen In**.
    
    Only one of these options is shown at a time, and which option is available depends on whether Multi-Party Calls and Enhanced Monitoring are enabled in Amazon Connect.

#### See Also

- [Enable Listen In for Supervisors](https://help.salesforce.com/s/articleView?id=service.voice_listen_in_setup.htm&release=264.0.0&type=5 "Enable supervisors to listen in to any ongoing call from Command Center for Service.")