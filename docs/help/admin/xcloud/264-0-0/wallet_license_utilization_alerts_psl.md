---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e5dfd2e78eafe2d39cedf054048082ed2c4110a6a06a5c671eb984c75c3c7e
title: Configure the License Utilization Alerts Flow for Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2c182d6f5bd65df2f762a07fc6f049539e09ad49812b3690adc52bd5b3d8a1
description: Creating alerts for permission set licenses involves configuring the License Utilization Alerts flow to define which user licenses to monitor and the percentage thresholds that trigger an alert.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Configure the License Utilization Alerts Flow for Permission Set Licenses

Creating alerts for permission set licenses involves configuring the License Utilization Alerts flow to define which user licenses to monitor and the percentage thresholds that trigger an alert.

You must create separate flows for user license and permission set licences. See [Configure the License Utilization Alerts Flow for User Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_user.htm&release=264.0.0&type=5 "Creating alerts for user licenses involves configuring the License Utilization Alerts flow. Define which user licenses to monitor and the percentage thresholds that trigger an alert.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_tip.png)

Tip You can save the flow at any time so you don’t lose your work. When you save the flow, it becomes version 1 but isn’t yet activated so you can continue modifying this version. Give it a descriptive name, for example, “Alerts for Permission Set Licenses.”

1. From the App Launcher, select **Automations**.
2. From the Flows tab, click **New**, then enter License Utilization in Search to locate and select the License Utilization Alerts template.
3. (Optional) Change the schedule when the flow runs.
4. Click the Assign License Values element to create a list of permission set licenses to monitor.
    
    Change the default assignment for the Salesforce license to a permission set license, and then optionally add more licenses.
    
    1. Click **Add Assignment**.
    2. For Variable, enter CollectLicenses, and for Operator, select **Add**.
    3. For Value, type or copy the name of the permission set license as it appears in License Utilization.
    4. Repeat until you added all required permission set licenses.
    
    ![Assign License Values element showing multiple permission set licenses added to the CollectLicenses variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-assign-psl.png)
    
    If you accidentally mix user licenses and permission set licenses when assigning the license values, the flow only honors the license type indicated in the Create License Utilization Alert element. The flow silently ignores licenses that don’t match the indicated license type.
5. Click the Assign Thresholds element.
    
    The default threshold values are 80% and 90%. If the default values work for you, go to the next step. If not, modify or add threshold values. To add a threshold value, click **Add Assignment**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Variable</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">SetThresholdValue</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Operator</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Add</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Value</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Whole number (1 to 100)</td></tr></tbody></table>
    
    ![Assign Thresholds element showing the default utilization thresholds of 80 and 90 percent. You can add or update the default values using the SetThresholdValue variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-assign-thresholds.png)
6. Click the Create License Utilization Alert element.
    
    For License Type, delete the current value that collects user licenses and update it to `LicenseType_PermissionSetLicense`.
    
    ![Create License Utilization Alert element displaying License Type set to LicenseType\_PermissionSetLicense.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-lu-alerts-psl-license-type.png)
7. Save the flow and give it a descriptive name.
8. Activate the flow.

Next:

- (Optional) [Configure the License Utilization Alerts Flow for User Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_user.htm&release=264.0.0&type=5 "Creating alerts for user licenses involves configuring the License Utilization Alerts flow. Define which user licenses to monitor and the percentage thresholds that trigger an alert.").
- [Create a License Utilization Notifications Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications.htm&release=264.0.0&type=5 "After you configured which licenses to monitor and defined the thresholds to trigger alerts, you can create the flow for alert notifications. You can send notifications to members of a profile, permission set, or public group. You can also create separate notification flows for each member group.").

#### See Also

- [_Salesforce Help_: Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&language=en_US)
- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)