---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20ffa85e2c866deb0238055b38ccef9449d4edf60a5b960c7f46f737e5977ed6
title: Configure SLA-based Notifications for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_notif_config_sla_notif.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config_sla_notif.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4885e677aecaffa8f482156da18a39ab5c1b535cea124641b81209588e5f4b66
description: Help teams respond proactively to approaching or breached service-level agreement (SLA) and operational level agreement (OLA) milestones. by associating notifications with milestone actions.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure SLA-based Notifications for IT Services

Help teams respond proactively to approaching or breached service-level agreement (SLA) and operational level agreement (OLA) milestones. by associating notifications with milestone actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58902e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58902e68 ">To design notifications</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58902e68 ">Design Notifications</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58902e68 ">To configure SLA/OLA policies</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58902e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you configure SLA-based notifications, make sure that:

- Notifications are enabled and the required channels are configured.
- SLA policies and milestones are configured for your IT Service objects.

1. To create a notification and set the Usage Type to SLA/OLA, [configure notifications](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config.htm&type=5&language=en_US).
2. To provide your support team with a structured timeline for resolving incidents, problems, and change requests, [create an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_create.htm&type=5&language=en_US).
    
    Each policy includes the logic to enforce the correct service level.
3. To define the required, time-dependent steps within your SLA policies, [create milestones and add them to an SLA policy](https://help.salesforce.com/s/articleView?id=service.sla_policy_adding_sla.htm&language=en_US&type=5).
    
    Milestones ensure support reps resolve records correctly and on time. An SLA policy can have up to 10 milestones.
4. Add milestone actions to send notifications for warning, violation, or completion/success events.
5. Associate the notification with the milestone action.
6. Activate the SLA policy.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example For example, a service desk manager wants incident owners to receive alerts before a high-priority incident breaches its response SLA. The manager creates an SLA policy for high-priority incidents and adds a milestone that tracks acknowledgment time. The manager then configures a milestone action that sends multichannel notifications 30 minutes before the milestone is violated.

The notification can be delivered through email, Slack, Microsoft Teams, or in-app notifications to alert the assigned incident owner and support team. When an incident approaches its deadline, the notification triggers so the team can take action before the SLA is breached.