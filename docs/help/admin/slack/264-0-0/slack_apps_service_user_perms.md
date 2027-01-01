---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9ad8b75c3b39042c52ab323c55263a5cfce858d40a8ad8e3e392acccb8aeb86
title: Set Up Service Cloud for Slack User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_service_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_service_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e61f90814803d2416c481c605282b3ab2ef1c1b61ff9c812ad46c418b4ed4b7
description: Give users the permissions they need to connect their Salesforce account to Slack and to swarm on a record in Slack. You can either assign users the default Slack Service User permission set, or add the required user permissions to your own custom permission set or user profile. Then, give users access to the Swarm and Swarm Members objects.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Up Service Cloud for Slack User Permissions

Give users the permissions they need to connect their Salesforce account to Slack and to swarm on a record in Slack. You can either assign users the default Slack Service User permission set, or add the required user permissions to your own custom permission set or user profile. Then, give users access to the Swarm and Swarm Members objects.

If you create a custom permission set or use an existing one, make sure that the assigned users have Flow User and Service Cloud User licenses. All Service Cloud for Slack app users need the following app and system permissions at the profile level:

- Connect Salesforce with Slack
- Run Flows
- Slack Service User

1. Complete the Swarming user permissions setup. See [Set Up Swarming User Permissions](https://help.salesforce.com/s/articleView?id=service.set_up_perms_swarming.htm&type=5&language=en_US).
2. From Setup, in the Quick Find box, enter Slack, and then select **Initial Slack Setup**.
3. Under Salesforce Slack Apps Permissions and User Assignments, find the Service Cloud for Slack Permissions section.
4. To assign the out-of-the-box Slack Service User permission set, select **Go to Permissions** and assign users to it.
5. To use a custom permission set, select **Go to Permissions** and assign users to it. Assigned users must have the Flow User and Service Cloud User licenses.
    
    All Service Cloud for Slack app users need the Connect Salesforce with Slack, Run Flows, and Slack Service User app and system permissions. Assign users who will be working in Salesforce channels the Slack Record Channels Org permission.

To let users join a swarm in Slack, make sure the swarm members meet the following conditions.

- The swarm member must be a Salesforce user.
- The swarm member must have connected their Salesforce account to the Service Cloud for Slack app.
- The swarm member must belong to the same workspace as the swarm requester.