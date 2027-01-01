---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10c93cff5d97a4d635278bcf134d813ed760954805b6e02b4504357d83e5dc0e
title: Create Custom Reports for Mobile Device Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_device_management_crt.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_crt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee10866c28dd52c735aeefca8a9aa5a5550244a472e3d45845663dd07950f8ad
description: Using custom report types, you can create custom reports for Mobile Device Management statistics, such as how many active and revoked devices your Salesforce org has.
products:
  - Security
release: "264"
---
# Create Custom Reports for Mobile Device Tracking

Using custom report types, you can create custom reports for Mobile Device Management statistics, such as how many active and revoked devices your Salesforce org has.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68490e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">To view user devices that access Salesforce:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">View Devices</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">To create and update custom report types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">
              <ul>
                <li>Create and Customize Reports</li>
                <li>Manage Custom Report Types</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">To delete custom report types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68490e44 ">
              <ul>
                <li>Create and Customize Reports</li>
                <li>Manage Custom Report Types</li>
                <li>Modify All Data</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

Devices are exposed in the UserDevice and UserDeviceApplication sObjects. Use UserDevice to represent information that is unique to a device. Use UserDeviceApplication to represent information about applications installed on a device that is accessing Salesforce. See [UserDevice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdevice.htm) and [UserDeviceApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdeviceapplication.htm) in the Object Reference for Salesforce and Lightning Platform Developer Documentation.

Set up a customer report type for the UserDevice and UserDeviceApplication sObjects to generate Device Management custom reports. See [Custom Report Types](https://help.salesforce.com/s/articleView?id=xcloud.reports_report_type_setup.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

This custom report shows the number of active and revoked devices in your org, along with statistics about the devices and users logging into your org.

![Custom Mobile Device Tracking report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/security_auth_ver_mobile_device_tracking_report.png)

#### See Also

- [Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5 "Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.")