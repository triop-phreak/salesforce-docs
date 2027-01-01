---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 265f878a4a87905734eae3007467767d3b9257f88bef69165e90482becb3b1c5
title: Configure the License Utilization Alerts Flow for User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4e124caea3136b9c57ac90b090e7a83faf1bb24d8bab3ef975e472874a86aaa
description: Creating alerts for user licenses involves configuring the License Utilization Alerts flow. Define which user licenses to monitor and the percentage thresholds that trigger an alert.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Configure the License Utilization Alerts Flow for User Licenses

Creating alerts for user licenses involves configuring the License Utilization Alerts flow. Define which user licenses to monitor and the percentage thresholds that trigger an alert.

Before you begin:

- Do you have your list of user license names ready to go?
- Did you copy the names directly from License Utilization?

You must create separate flows for user license and permission set licenses. See [Configure the License Utilization Alerts Flow for Permission Set Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_psl.htm&release=264.0.0&type=5 "Creating alerts for permission set licenses involves configuring the License Utilization Alerts flow to define which user licenses to monitor and the percentage thresholds that trigger an alert."). The flow only honors the license type that you indicate in the Create License Utilization Alert element.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip You can save the flow at any time so you don’t lose your work. When you save the flow, it becomes version 1 but isn’t yet activated so you can continue modifying this version. Give it a descriptive name, for example, “Alerts for User Licenses.”

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Alerts template.
3. (Optional) Change the schedule when the flow runs.
4. Click the Assign License Values element to create a list of user licenses to monitor.
    
    Keep or change the default assignment for the Salesforce license, or add more licenses.
    
    1. Click **Add Assignment**.
    2. For Variable, enter CollectLicenses, and for Operator, select **Add**.
    3. For Value, type or copy the name of the user license as it appears in License Utilization.
    4. Repeat until you added all required user licenses.
    
    ![Assign License Values element showing multiple user licenses added to the CollectLicenses variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-assign-user-licenses.png)
    
    If you accidentally mix user licenses and permission set licenses when assigning the license values, the flow only honors the license type indicated in the Create License Utilization Alert element in step 6. The flow silently ignores licenses that don’t match the indicated license type.
5. Click the Assign Thresholds element.
    
    The default threshold values are 80% and 90%. If the default values work for you, go to the next step. If not, modify or add threshold values. To add a threshold value, click **Add Assignment**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Variable</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">SetThresholdValue</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Add</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Whole number (1 to 100)</td></tr></tbody></table>
    
    ![Assign Thresholds element showing the default utilization thresholds of 80 and 90 percent. You can add or update the default values by using the SetThresholdValue variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-assign-thresholds.png)
6. Click the Create License Utilization Alert element.
    
    Notice that for License Type is already collecting user licenses, so no modifications are required.
    
    ![The Create License Utilization Alert element showing that the License Type is set to collect user licenses.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-user-license-type.png)
7. Save the flow and give it a descriptive name.
8. Activate the flow.

Next:

- (Optional) [Configure the License Utilization Alerts Flow for Permission Set Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_psl.htm&release=264.0.0&type=5 "Creating alerts for permission set licenses involves configuring the License Utilization Alerts flow to define which user licenses to monitor and the percentage thresholds that trigger an alert.").
- [Create a License Utilization Notifications Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications.htm&release=264.0.0&type=5 "After you configured which licenses to monitor and defined the thresholds to trigger alerts, you can create the flow for alert notifications. You can send notifications to members of a profile, permission set, or public group. You can also create separate notification flows for each member group.").

#### See Also

- [_Salesforce Help_: Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&language=en_US)
- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)