---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0f7aa05182ee9b20cd4783856f080b62ee576a21177db661e6f60124417ab1c
title: Send License Utilization Alerts to Multiple Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_notifications_mult_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_notifications_mult_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f090d1ef0955c83210c917983db9d58a9a7cf5a7b69f317e8dbbc320c285c90f
description: Send alerts to everyone assigned to the specified profiles. Because the License Utilization Notification template’s default behavior is to send notifications to only the System Administrator profile, the flow requires some changes.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Send License Utilization Alerts to Multiple Profiles

Send alerts to everyone assigned to the specified profiles. Because the License Utilization Notification template’s default behavior is to send notifications to only the System Administrator profile, the flow requires some changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note To send an alert notification to only one profile, or to only the default System Administrator profile, see [Send License Utilization Alerts to a Profile's Users](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_profile.htm&release=264.0.0&type=5 "Send alerts to everyone assigned to a single specific profile. Because the License Utilization Notification template is configured to notify via the System Administrator profile by default, no flow changes are required if this is the profile you want to notify. However, you can swap out the System Administrator profile and indicate another profile, without any other flow modifications required. Use this method when your alert audience maps cleanly to an existing profile.").

Before you begin, collect a list of profiles to notify.

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Notification template.
3. Select the Get System Administrator Profile element, and change the label and API name, for example, Get Profiles (1).
    
    In this example, we’re going to send notifications members who belong to three different profiles: System Administrator, Marketing User, and Standard User.
4. From Condition Requirements, change the operator to **Any Condition Is Met (OR)** (2).
5. Under Filter Profile Records, click **Add Condition**, then indicate:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Profile name, for example, Standard User</td></tr></tbody></table>
6. Repeat until you added all the required profiles.
    
    1. For How Many Records to Store, select **All records** (3).
    2. For How to Store Records, select **Choose fields and let Salesforce do the rest**.
        
        Leave the default value of `Id` for the Field (4).
    
    ![The Get Profiles element, which defines the profiles to notify.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-mult-profiles.png)
7. Next, collect the user IDs for the members of the profiles to make that information available to the Get Users element.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) under the Get Profiles element, then select **Transform**.
    2. In the Label field, enter Profile Collection.
    3. For Source Data, add **Profiles from Get\_Profiles**.
    4. For Target Data, add **Text**.
    5. Click **Allow multiple values (collection)**, then click **Create**.
    6. Map `Profile_Collection` under Target Data to `Id` under Source Data.
    
    ![The Transform element collects the user IDs of the members of the multiple profiles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-mult-profiles-transform.png)
8. Now, indicate to get the users who are members of the profiles.
    
    Click the Get Users element, and go to Filter User Records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Profile ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">In</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Profile Collection</td></tr></tbody></table>
9. Save the flow and give it a descriptive name.
10. Activate the flow.

#### See Also

- [_Salesforce Help_: Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&language=en_US)