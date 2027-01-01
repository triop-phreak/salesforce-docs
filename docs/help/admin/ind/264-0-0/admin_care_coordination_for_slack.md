---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0196e1281dd34afe7d760ced83dc9293d7fc9ffcca96c89f6fb5acd8514e2a31
title: Care Coordination for Slack (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50d9259ac727be6cd7193dabd842ab40cc80895976151362179cf7df1cd1b1a1
description: Improve patient outcomes and reduce healthcare costs by using the Care Coordination for Slack app to alert your care coordinators about updates to their patients’ health records.
products:
  - Health
release: "264"
---
# Care Coordination for Slack (Managed Package Feature)

Improve patient outcomes and reduce healthcare costs by using the Care Coordination for Slack app to alert your care coordinators about updates to their patients’ health records.

Set up dedicated critical notification channels that make higher priority updates easier to find. Use the out-of-the-box Health Cloud notification flows or clone and configure them to set up your own custom notifications.

## Limitations

- The Care Coordination for Slack app only works if you’re using the Care Plans feature from the Health Cloud managed package.
- Notifications for updates related to a patient’s health records are sent only if the patient has at least one active care plan.
- Notifications are only sent to care coordinators who are assigned the role of Care Coordinator on a patient’s active care teams.

- **[Types of Notifications in Care Coordination for Slack](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_regular_and_critical_notifications.htm&release=264.0.0&type=5)**  
    Care coordinators receive Slack notifications when certain patient records are created or updated. Most notifications are delivered to the Care Coordination for Slack app in its Messages tab. However, to make sure that your care coordinators arenFixed’t overwhelmed with notifications, we’re also introducing the concept of critical notifications.
- **[Create and Assign a Care Coordination for Slack Permission Set to Users](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_permset.htm&release=264.0.0&type=5)**  
    You and your users need a permission set with the Connect Salesforce with Slack system permission to use Care Coordination for Slack. Because we don’t ship a permission set with that permission out-of-the-box, you have to create a custom permission set and assign it to your users and yourself.
- **[Enable Care Coordination for Slack](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_enable_feature.htm&release=264.0.0&type=5)**  
    Before your users can use the Care Coordination for Slack app, you must integrate Slack with Salesforce and enable the app.
- **[Clone and Activate Flows for the Care Coordination for Slack App](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_activate_flows.htm&release=264.0.0&type=5)**  
    The provided flows for the Care Coordination for Slack app aren’t activated by default. Clone and activate the flows for the types of notifications your care coordinators need.
- **[Custom Notifications in Care Coordination for Slack](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_custom_notifications.htm&release=264.0.0&type=5)**  
    In addition to the notifications included with Care Coordination for Slack, you can also configure custom notifications for any object that references patients. Configure custom notifications by creating a custom notification type and then cloning and modifying an out-of-the-box notification flow.
- **[Create Critical Notifications Channels](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_create_channels.htm&release=264.0.0&type=5)**  
    To ensure that you don’t overwhelm your care coordinators with notifications, set up critical notifications channels where they only get specific types of notifications.