---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6661e615933423468650206b4ed54bee0f3c8bddfe29b2ddabc3d90f5dcb5bef
title: Create a License Utilization Notifications Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb914434adcbe7e4dbf4fde19bdc203d4448445bb7f3f2812b4cd3dc9fca6018
description: After you configured which licenses to monitor and defined the thresholds to trigger alerts, you can create the flow for alert notifications. You can send notifications to members of a profile, permission set, or public group. You can also create separate notification flows for each member group.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a License Utilization Notifications Flow

After you configured which licenses to monitor and defined the thresholds to trigger alerts, you can create the flow for alert notifications. You can send notifications to members of a profile, permission set, or public group. You can also create separate notification flows for each member group.

Before you begin:

- Configure the License Utilization Alerts flows for user or permission set licenses, or both.
- Create a custom notification type with the name, `Send License Utilization Alert`.
- Determine the recipients for the notifications, and which delivery method to use to reach the correct set of users: profile, permission set, or public group.

- **[Send License Utilization Alerts to a Profile's Users](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_profile.htm&release=264.0.0&type=5)**  
    Send alerts to everyone assigned to a single specific profile. Because the License Utilization Notification template is configured to notify via the System Administrator profile by default, no flow changes are required if this is the profile you want to notify. However, you can swap out the System Administrator profile and indicate another profile, without any other flow modifications required. Use this method when your alert audience maps cleanly to an existing profile.
- **[Send License Utilization Alerts to Multiple Profiles](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_notifications_mult_profiles.htm&release=264.0.0&type=5)**  
    Send alerts to everyone assigned to the specified profiles. Because the License Utilization Notification template’s default behavior is to send notifications to only the System Administrator profile, the flow requires some changes.
- **[Send License Utilization Alerts to Users Assigned to a Permission Set](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_psl.htm&release=264.0.0&type=5)**  
    To send notifications to users assigned to a permission set, the provided License Utilization Notification template requires some changes.
- **[Send License Utilization Alerts to a Public Group's Members](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_pubgroup.htm&release=264.0.0&type=5)**  
    To send notifications to users who are members of a public group, the provided License Utilization Notification template requires some changes.

#### See Also

- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)