---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 045cb5f468c700b3f67e4b864c2dc603ec74b732d1a40db07b32373b9f1fd8b9
title: Create Alerts for Security Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_create_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_create_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0d030329cd207618de5e262eeee30546348db0e1370f3d928f35513b3ecaf0
description: Create custom alerts to immediately learn about changes made to security settings that you care about. Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want so that you can stay informed of your tenant’s security posture.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Alerts for Security Changes

Create custom alerts to immediately learn about changes made to security settings that you care about. Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want so that you can stay informed of your tenant’s security posture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145995e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145995e74 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145995e74 ">View Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145995e74 ">To create and edit Security Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145995e74 ">Manage Security Center</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can automate processes for Security Center alerts with Salesforce Flow without having to select an alert type.

Customize your alerts to learn about changes to how your users log in, which permissions are assigned, and how many apps and managed package are installed. To create an alert:

1. From the Security Center dashboard, click the Alert Settings tab.
2. Click the **New Alert** button, then complete the fields. You can choose to receive one or both of the alert types.
3. When every field is complete, save the alert as a draft, or save and activate.
    
    ![Complete the fields to create a new Alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_alert_settings_update.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

You track multiple connected tenants. Monitoring how many users have the Modify All Data permission is more difficult as your org grows. Instead of periodically checking the assigned permissions for each tenant, you can create an alert. Then you receive an email and an in-app notification so that you know when the total users with the Modify All Data permission exceeds your specified threshold or increases. With this information, you can reevaluate your tenant’s security posture. You can also trigger a flow on the TenantSecurityNotification object for this alert to incorporate a custom business process. For more examples, see [Use Cases for Alerts](https://help.salesforce.com/s/articleView?id=xcloud.security_center_alerts_use_cases.htm&release=264.0.0&type=5 "This page contains examples of custom alerts that you can create to monitor your tenant’s security.").

From the Alert Settings page, use the dropdown menu to activate, deactivate, or edit each alert. Click the name of an alert to see a history of when it was triggered.

- **[Use Cases for Alerts](https://help.salesforce.com/s/articleView?id=xcloud.security_center_alerts_use_cases.htm&release=264.0.0&type=5)**  
    This page contains examples of custom alerts that you can create to monitor your tenant’s security.