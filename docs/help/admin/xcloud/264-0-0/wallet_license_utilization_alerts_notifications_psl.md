---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c50ac8c30fa36b6824028964a8c6a941041ba51360d54a7ffab31bfc8c4ec82
title: Send License Utilization Alerts to Users Assigned to a Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_notifications_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e7081e22b55213799999cd3afb77b2e36923f833658c8628199e21b162150d9
description: To send notifications to users assigned to a permission set, the provided License Utilization Notification template requires some changes.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Send License Utilization Alerts to Users Assigned to a Permission Set

To send notifications to users assigned to a permission set, the provided License Utilization Notification template requires some changes.

Because the default flow is configured for profiles, you’ll update the flow to collect the permission set for a specific permission set name. Then you fetch all the permission set assignments, and transform those assignments into a collection of user IDs. Then, you modify the Get Users element to filter by that collection and return only the users who have the permission set. The rest of the flow for email delivery and the in-app notification remains unchanged.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip You can save the flow at any time to make sure that you don’t lose your work. When you save the flow, it becomes version 1 but isn’t yet activated so you can continue modifying this version. Give it a descriptive name, for example, License Utilization Notifications by Permission Set.

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Notification template.
3. Select the Get Users element, and under Filter User Records, remove the Profile ID field to disconnect the Get Users element from the Get System Administrator Profile element.
    
    Delete the Get System Administrator Profile element.
    
    ![The element menu where you can delete the Get System Administrator Profile element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-delete-sys-admin.png)
4. Retrieve the appropriate permission set records.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) above the Get Users element to add the Get Records element.
    2. In the Label field, enter Permission Set Records.
    3. For Salesforce Object, find and enter **Permission Set**.
    4. Under Filter Permission Set Records, indicate:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Permission Set Name</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Permission set name, for example, <code>Data Cloud User</code></td></tr></tbody></table>
    
    ![The Get Records element finding the Permission Set records by using the Permission Set Name field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-get-psl-records.png)
5. Next, get the permission set assignments.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) under the Permission Set Records element, then select **Get Records**.
    2. In the Label field, enter Permission Set Assignments.
    3. For Salesforce Object, find and enter **Permission Set**.
    4. Under Filter Permission Set Records, indicate:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Permission Set ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Equals</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;"><code>{!Permission_Set_Records.Id}</code></td></tr></tbody></table>
        
        For How Many Records to Store, select **All records**.
    
    ![The Get Records element set to retrieve all Permission Set Assignment records filtered by Permission Set ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-get-psl-assignments.png)
6. Next, collect the user IDs to make that information available to the Get Users element.
    
    1. Click Add Element ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/orchestrator_fbuilder_circleplus.png) under the Permission Set Assignments element, then select **Transform**.
    2. In the Label field, enter User ID Collection.
    3. For Source Data, add Permission Set Assignments.
    4. For Target Data, add Text.
    5. Click **Allow multiple values (collection)**, then click **Create**.
    6. Map the User\_ID\_Collection under Target Data to the AssigneeId under Source Data.
    
    ![The Transform element showing the mapping of AssigneeId to the User Id Collection variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-psl-userid-transform.png)
7. Now, indicate to get only the users who are assigned that permission set.
    
    Click the Get Users element, and go to Filter User Records.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Field</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">User ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">In</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">User ID Collection</td></tr></tbody></table>
    
    ![The Get Users element filters users that are in the User ID Collection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-notif-psl-get-users.png)
8. Save the flow and give it a descriptive name.
9. Activate the flow.

#### See Also

- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)