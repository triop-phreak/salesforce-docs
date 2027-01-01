---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a3cc2b0f8db1e29e07100ad94473ebfa5a32e6e1c31d9b2221b9cee020f2f43
title: Mobile Device Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_device_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737164e0b7a5517d462022dbc756e5b0d886d2fbc1ee0fc4f23e171d98d630c1
description: Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.
products:
  - Security
release: "264"
---
# Mobile Device Tracking

Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16932e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16932e62 ">To view user devices that access Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16932e62 ">View Devices</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16932e62 ">To edit user devices:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16932e62 ">Manage Devices</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Device Management was beta in Spring ’20 and Summer ’20. Mobile Device Tracking, its replacement, became generally available in Winter ’21. It has significant differences from Device Management. To use Mobile Device Tracking, contact Salesforce Customer Support.

Mobile Device Tracking can be used with devices attempting to log in to your org using a mobile Salesforce app. Mobile Device Tracking doesn’t work with logins through browsers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Mobile device tracking, including the Mobile Publisher mysalesforce app, isn’t supported.

Configure Mobile Device Tracking with API or Apex calls. You can access the UserDevice and UserDeviceApplication sObjects using API and Apex calls, but there isn’t a native UI for viewing and managing devices. Instead, use Visualforce with Mobile Device Tracking to create a basic UI for viewing and managing devices.

- **[View Devices with Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_view.htm&release=264.0.0&type=5)**  
    You can view devices using REST API, SOQL queries in Apex, or any other method that you use to interact with sObjects.
- **[Manage Device Access with Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_revoke.htm&release=264.0.0&type=5)**  
    You can manage which devices access your Salesforce data. Store a mobile device's unique identifier, then you can approve or revoke that device's access.
- **[Use Visualforce with Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_visualforce.htm&release=264.0.0&type=5)**  
    In addition to configuring Mobile Device Tracking using APIs, you can interact with it through Apex and a Visualforce page.
- **[Create Custom Reports for Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_crt.htm&release=264.0.0&type=5)**  
    Using custom report types, you can create custom reports for Mobile Device Management statistics, such as how many active and revoked devices your Salesforce org has.

#### See Also

- [Monitor and Audit Security in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_audit.htm&release=264.0.0&type=5 "Salesforce security is an ongoing practice. Audit changes to your org’s security, including field and setup changes. Track user logins, mobile device access, and user identity verification events.")
- [Object Reference for Salesforce and Lightning Platform: UserDevice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdevice.htm)
- [Object Reference for Salesforce and Lightning Platform: UserDeviceApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdeviceapplication.htm)