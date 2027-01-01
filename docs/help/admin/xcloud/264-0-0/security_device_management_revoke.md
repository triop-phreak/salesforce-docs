---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24a9d6023e11b07fb8c672a30ad569495f0740abcf9bcd05369529731fff1aa7
title: Manage Device Access with Mobile Device Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_device_management_revoke.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_revoke.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea008fb2c326ba166a521233f37e3819ec7b4492e971d2a9edb9b9636ddfc26f
description: You can manage which devices access your Salesforce data. Store a mobile device's unique identifier, then you can approve or revoke that device's access.
products:
  - Security
release: "264"
---
# Manage Device Access with Mobile Device Tracking

You can manage which devices access your Salesforce data. Store a mobile device's unique identifier, then you can approve or revoke that device's access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79750e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79750e64 ">To view user devices that access Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79750e64 ">View Devices</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79750e64 ">To edit user devices:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79750e64 ">Manage Devices</td>

          </tr>
        </tbody>
      </table>

Devices are exposed in the UserDevice and UserDeviceApplication sObjects. Use UserDevice to represent information that is unique to a device. Use UserDeviceApplication to represent information about applications installed on a device that is accessing Salesforce. See [UserDevice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdevice.htm) and [UserDeviceApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdeviceapplication.htm) in the Object Reference for Salesforce and Lightning Platform Developer Documentation.

The UserDevice sObject contains the UserProvidedDeviceIdentifier field. In this field, you can store a mobile device's identifier like a serial number. When you add a device, its status is set to Pending Approval. To show that you're allowing a device to access your org, you can change its status to approved. To revoke access to a device, change the device's status to revoked.

Disallowing device access based on device status requires a setting change. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **System Settings**. Enable Prevent login from mobile user devices with revoked status. You can also access this setting in Identity Verification Settings. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Identity Verification**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Apple no longer supports IMEI calls at the device level in the Salesforce app. Use your EMM solution to provide this information.

Revoke devices through Apex using the UserDevice sObject.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

This Apex call fetches a device for a specific user, revokes it, and updates the list of records.

```
// Fetch UserDevice sObjects for a specific user
List<UserDevice> userDevices = new List<UserDevice>();
userDevices = [SELECT Id FROM UserDevice WHERE User.Username = 'astro@salesforce.com'];

// Loop through UserDevices in the list and change the status to revoked
for (UserDevice ud : userDevices) {
    ud.status = 'Revoked';
}

// Update the list of UserDevices records in Salesforce
update userDevices;
```

#### See Also

- [Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5 "Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.")