---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d71af37ec19d193006a03cbf04218d1681b63d944cb99ad719741f2064aa391
title: Send License Utilization Alerts to a Profile's Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_notifications_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06c05106c99c24f0080f51384a6ba128357a6b76a33a1c5497fb95ec6640e02d
description: Send alerts to everyone assigned to a single specific profile. Because the License Utilization Notification template is configured to notify via the System Administrator profile by default, no flow changes are required if this is the profile you want to notify. However, you can swap out the System Administrator profile and indicate another profile, without any other flow modifications required. Use this method when your alert audience maps cleanly to an existing profile.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Send License Utilization Alerts to a Profile's Users

Send alerts to everyone assigned to a single specific profile. Because the License Utilization Notification template is configured to notify via the System Administrator profile by default, no flow changes are required if this is the profile you want to notify. However, you can swap out the System Administrator profile and indicate another profile, without any other flow modifications required. Use this method when your alert audience maps cleanly to an existing profile.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip You can save the flow at any time to make sure you don’t lose your work. When you save the flow, it becomes version 1 but isn’t yet activated so you can continue modifying this version. Give it a descriptive name, for example, License Utilization Notifications by Profile.

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Notification template.
3. Decide which profile to notify.
    
    - To notify users in more than one profile, see [Send License Utilization Alerts to Multiple Profiles](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_notifications_mult_profiles.htm&release=264.0.0&type=5 "Send alerts to everyone assigned to the specified profiles. Because the License Utilization Notification template’s default behavior is to send notifications to only the System Administrator profile, the flow requires some changes.").
    - To notify only the System Administrator profile, you’re good to go. Go to step [5](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_profile.htm&release=264.0.0&type=5).
    - To notify a different profile, delete System Administrator and replace it with the desired profile name (1). (Recommended) Update the Label and Description to match the profile name, if desired (2). Be sure to also update the API name.
    
    ![Notification flow element where the System Administrator profile is replaced with a new profile name by updating the Label and API Name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-diff-profile.png)
4. Under Filter Profile Records, click **Add Condition**, then indicate:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Profile name, for example, Standard User</td></tr></tbody></table>
5. Save the flow and give it a descriptive name.
6. Activate the flow.

#### See Also

- [_Salesforce Help_: Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&language=en_US)