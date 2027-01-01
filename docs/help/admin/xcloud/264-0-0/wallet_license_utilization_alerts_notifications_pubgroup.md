---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c5165937e036e63b50054bed955da4e82e484f70ef169c117ee6cab9dc8ef6
title: Send License Utilization Alerts to a Public Group's Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_notifications_pubgroup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_pubgroup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40689f1726d0842e174a089c2449bc06c2bf289095179653e9e7f6efd15f09ac
description: To send notifications to users who are members of a public group, the provided License Utilization Notification template requires some changes.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Send License Utilization Alerts to a Public Group's Members

To send notifications to users who are members of a public group, the provided License Utilization Notification template requires some changes.

Before you begin, select or create a public group to use for License Utilization alert notifications.

Because the default flow is configured for profiles, you’ll update the flow to look up the public group by name. You then fetch all of its members, and transform those members into a collection of user IDs. Then, you modify the Get Users element to filter by that collection and return only the users who belong to the public group. The rest of the flow for email delivery and the in-app notification remains unchanged.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip You can save the flow at any time to make sure that you don’t lose your work. When you save the flow, it becomes version 1 but isn’t yet activated so you can continue modifying this version. Give it a descriptive name, for example, License Utilization Notifications by Public Group.

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Notification template.
3. Select the Get Users element, and under Filter User Records, remove the Profile ID field to disconnect the Get Users element from the Get System Administrator Profile element.
    
    Delete the Get System Administrator Profile element.
    
    ![The element menu where you can delete the Get System Administrator Profile element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-delete-sys-admin.png)
4. Get the public group records.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) above the Get Users element to add the Get Records element.
    2. In the Label field, enter Public Group Records.
    3. For Salesforce Object, find and enter **Group**.
    4. Under Filter Group Records, indicate:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Name</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Public group name, for example, <code>LU Admins</code></td></tr></tbody></table>
    
    ![Get Records element configured to find Group records by filtering on the public group name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-group-records.png)
5. Next, retrieve the members of the public group.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) under the Public Group Records element, then select **Get Records**.
    2. In the Label field, enter Group Member Records.
    3. For Salesforce Object, find and enter **Group Member**.
    4. Under Filter Permission Set Records, indicate:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Group ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;"><code>{!Public_Group_Records.Id}</code></td></tr></tbody></table>
        
        For How Many Records to Store, select **All records**.
    
    ![The Get Records element to retrieve all members of the public group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-group-members.png)
6. Next, collect the user IDs for the public group records to make that information available to the Get Users element.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) under the Group Member Records element, then select **Transform**.
    2. In the Label field, enter User ID Collection.
    3. For Source Data, add Group Member Records.
    4. For Target Data, add Text.
    5. Click **Allow multiple values (collection)**, then click **Create**.
    6. Map `User_ID_Collection` under Target Data to `UserOrGroupId` under Source Data.
    
    ![The Transform element collects the user IDs of the members of the public group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-group-transform.png)
7. Now, indicate to get only the users who are members of the public group.
    
    Click the Get Users element, and go to Filter User Records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">User ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">In</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">User ID Collection</td></tr></tbody></table>
    
    ![The Get Users element filters users that are in the User ID Collection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-group-get-users.png)
8. Save the flow and give it a descriptive name.
9. Activate the flow.

#### See Also

- [_Salesforce Help_: Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US)