---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 980be20c7ddca590f0ac2d3c15357be624d2bf9550b47fd8478fe72aeded3512
title: Configure Related Object Notifications for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_notif_config_related_obj_notif.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config_related_obj_notif.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b9c4f3a617cb359199acb3353bd2a3252b728fe35618a4d9d8050c3023b5931
description: Send notifications when related (child) records are added, removed, or when parent records are updated. Use related object notifications to track child entities associated with your reference object.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Related Object Notifications for IT Services

Send notifications when related (child) records are added, removed, or when parent records are updated. Use related object notifications to track child entities associated with your reference object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18376e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18376e71 ">To design notifications</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18376e71 ">Design Notifications</td>

          </tr>
        </tbody>
      </table>

- Enable multichannel notifications and configure channels. See [Enable IT Notifications](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_enable_feature.htm&release=264.0.0&type=5 "Use Salesforce Go to enable and configure notifications for your IT service team and employees.").
- Create a notification with a reference object. See [Configure Notifications for Your IT Teams](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config.htm&release=264.0.0&type=5 "Configure notifications to deliver real-time updates to your teams and employees through Email, In-app, Slack, or Microsoft Teams when specific events occur. Use a simple guided setup to design notifications for different groups of people and types of objects with additional business logic.").

1. From Setup, in the Quick Find box, enter Multi-channel Notifications, and then select **Multi-channel Notifications**.
2. On the All Notifications page, click **New** to create a notification, or open an existing draft notification.
3. In Basic Information, select the reference object, and then set **Usage Type** to **Related Object**.
4. In the **Related Object** field, select the child entity that is related to the reference object.
5. Click **Next**, and then configure trigger conditions using one of these event types:
    - **Parent Update**: Trigger when the parent record changes.
    - **Associate**: Trigger when a child record is added to or linked with the parent record.
    - **Disassociate**: Trigger when a child record is removed from or unlinked from the parent record.
6. Configure recipients, content, and channels, and then save and activate the notification.
    
    You can use the same channel configuration options available for direct notifications.
7. Test the notification.
    1. On the All Notifications page, open the actions menu for your related object notification.
    2. Click **Test Notification**.
    3. Select a record and destination, send the test notification, and verify the message in the selected channels.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example For example, an incident manager wants to notify fulfillers when an incident comment is added to a high-priority incident. The manager sets **Reference Object** to Incident, selects **Usage Type** as **Related Object**, and chooses the comment object in **Related Object**. The manager then sets the trigger type to **Associate** and configures Slack and in-app channels. When a new comment is added, the configured recipients receive the notification.