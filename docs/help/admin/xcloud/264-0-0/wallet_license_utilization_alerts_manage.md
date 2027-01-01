---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f122c7be2c232ccb44207ed988c31ef8b10db39a1733fdb551d4dc23c98a4f
title: Manage License Utilization Threshold Alerts and Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization_alerts_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2237d60ae9745793b3dbcd328d289be2cbfc76a4234aa431ce7ba157272f4884
description: Create License Utilization alerts and notifications by using the provided templates. The templates make it easy to indicate the licenses to monitor and who to notify when the thresholds are met.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Manage License Utilization Threshold Alerts and Notifications

Create License Utilization alerts and notifications by using the provided templates. The templates make it easy to indicate the licenses to monitor and who to notify when the thresholds are met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8016e62">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To access License Utilization:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">View License Utilization</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To build alerts and notifications by using the License Utilization
            templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">View License Utilization</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To edit process automation settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To activate or modify a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">Manage Flow</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To run a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To view notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">To create and edit notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8016e62 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

The License Utilization alerts framework provides two flow templates that work together:

- License Utilization Alerts flow: defines which licenses to monitor and the usage thresholds that trigger the alerts. This flow is scheduled and runs automatically on a recurring basis. To monitor both user and permission set licenses, you must create a separate flow for each license type.
- License Utilization Notification flow: sends the notifications (email and in-app) when a threshold is breached.

You can send notifications to a profile, a public group, or a permission set, giving you flexibility in who gets alerted for which licenses.

The TenantConsumptionAlert object serves as the system of record for the alert. It acts as an audit trail for historical purposes and deeper analysis. You can query its fields for auditing, debugging, and building custom reporting and automation. When the scheduled flow creates a record here, it initiates the notification process.

Before you begin:

- Decide which licenses to monitor and receive alert notifications for.
- Set the default workflow user to run the schedule-triggered flows.
- Determine who is going to receive notifications.
- (Optional) Create a public group if you plan to use that notification method.

## Decide Which Licenses to Monitor

First, collect a list of licenses that you want to monitor, that is, receive alert notifications if their utilization exceeds specific thresholds. You must enter the license name exactly as it appears in License Utilization, so we recommend that you copy the names of all licenses into a separate and handy doc or text file. You can’t select all licenses in the flow, so you must indicate each license individually.

License Utilization supports two license types: user licenses and permission set licenses. To monitor each license type, you create a separate flow. When you create your list, group license names by license type so you can easily identify which licenses to include in each flow.

## Set the Default Workflow User in Process Automation Settings

Because the License Utilization Alerts flow is schedule-triggered, you must define a default workflow user to run the flow. If the user who created the automation is no longer active, the specified default workflow user is associated with the actions that the automation runs.

If you haven’t yet defined the default workflow user, you see this warning message when you open the License Utilization Alerts flow template:

```
For scheduled trigger flow, specify the default workflow user in your org's process automation settings.
```

Be sure to select an active user who has a verified email address. See Salesforce Help: [Identify Your Salesforce Org’s Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&language=en_US&type=5) for details.

## Create a Custom Notification Type

In-app notifications require that a custom notification type exists before a flow can use it, in this case, the License Utilization Notification flow. The flow template already references the Send License Utilization Alert notification, so be sure to create yours with the same name.

To create the custom notification, see Salesforce Help: [Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&language=en_US&type=5). Be sure to indicate Send License Utilization Alert for the custom notification name.

Mobile app notifications require extra configuration. Be sure that **Mobile Apps** is enabled for the appropriate mobile phone operating systems in the Notification Delivery Settings setup page.

![Make sure that iOS and Android are selected for the Mobile app for the Send License Utilization Alert in Notification Delivery Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-mobile-deliv-settings.png)

For more information, see:

- Salesforce Help: [Manage Notification Delivery Settings](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&language=en_US&type=5)
- Salesforce Help: [Control Access and Security for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_security.htm&language=en_US&type=5)

## Determine the Notification Recipients

You determine who receives License Utilization alerts notifications. All methods result in recipients receiving both email and in-app notifications. You can reach different recipient types by creating multiple notification flows. For example, one flow can target users assigned to a profile and another can target users assigned to a permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d8016e275">Notification Recipients</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d8016e278">When to Use It</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d8016e281">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Notification Recipients" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e275 ">Profile</td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e278 ">
              <p>Use when the alert recipients are everyone assigned a specific profile, such as
                <code>System Administrator</code>. To notify only users who are assigned to
                the System Administrator profile, no flow modifications are required. Best when your
                alert audience aligns cleanly with an existing profile.
              </p>
              <p style="margin-bottom:0;">With some minor
                modifications to the flow, you can send notifications to members of multiple
                profiles.</p>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e281 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_profile.htm&amp;release=264.0.0&amp;type=5" title="Send alerts to everyone assigned to a single specific profile. Because the License Utilization Notification template is configured to notify via the System Administrator profile by default, no flow changes are required if this is the profile you want to notify. However, you can swap out the System Administrator profile and indicate another profile, without any other flow modifications required. Use this method when your alert audience maps cleanly to an existing profile.">Send License Utilization Alerts to a Profile's Users</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_notifications_mult_profiles.htm&amp;release=264.0.0&amp;type=5" title="Send alerts to everyone assigned to the specified profiles. Because the License Utilization Notification template’s default behavior is to send notifications to only the System Administrator profile, the flow requires some changes.">Send License Utilization Alerts to Multiple Profiles</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipients" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e275 ">Permission set</td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e278 ">Use when the alert audience is all members assigned to a specific permission
              set, for example, Data Cloud User. Requires modifying the notification flow to look
              up the permission set, its assignments, and the corresponding users.</td>

            <td data-label="Learn More" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e281 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_psl.htm&amp;release=264.0.0&amp;type=5" title="To send notifications to users assigned to a permission set, the provided License Utilization Notification template requires some changes.">Send License Utilization Alerts to Users Assigned to a Permission Set</a></td>

          </tr>
          <tr class="">
            <td data-label="Notification Recipients" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e275 ">Public group</td>

            <td data-label="When to Use It" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e278 ">Use when your alert audience doesn't map to a profile or permission set. A
              public group enables you to create a curated list of members. Ideal for
              cross-functional groups, for example, account executives, finance managers, or
              operations leads. This option requires modifying the notification flow to look up
              the group and its members.</td>

            <td data-label="Learn More" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8016e281 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications_pubgroup.htm&amp;release=264.0.0&amp;type=5" title="To send notifications to users who are members of a public group, the provided License Utilization Notification template requires some changes.">Send License Utilization Alerts to a Public Group's Members</a></td>

          </tr>
        </tbody>
      </table>

## (Optional) Create a Public Group to Use for Notifications

If you plan to use a public group to determine who receives notifications, we recommend that you create the group now so it’s available when you go to build the License Utilization Notification flow. See Salesforce Help: [Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US&type=5) for details.

## What’s Next?

- Configure utilization alerts for user licenses.
- Configure utilization alerts for permission set licenses.

- **[Configure the License Utilization Alerts Flow for User Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_user.htm&release=264.0.0&type=5)**  
    Creating alerts for user licenses involves configuring the License Utilization Alerts flow. Define which user licenses to monitor and the percentage thresholds that trigger an alert.
- **[Configure the License Utilization Alerts Flow for Permission Set Licenses](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_psl.htm&release=264.0.0&type=5)**  
    Creating alerts for permission set licenses involves configuring the License Utilization Alerts flow to define which user licenses to monitor and the percentage thresholds that trigger an alert.
- **[Create a License Utilization Notifications Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_notifications.htm&release=264.0.0&type=5)**  
    After you configured which licenses to monitor and defined the thresholds to trigger alerts, you can create the flow for alert notifications. You can send notifications to members of a profile, permission set, or public group. You can also create separate notification flows for each member group.

#### See Also

- [_Salesforce Help_: Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&language=en_US)
- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [_Salesforce Help_: Create and Edit Public Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US)
- [_Salesforce Help_: Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&language=en_US)
- [_Salesforce Help_: Schedule-Triggered Flows](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_schedule.htm&language=en_US)
- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)
- [_Salesforce Help_: Digital Wallet Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet.htm&language=en_US)