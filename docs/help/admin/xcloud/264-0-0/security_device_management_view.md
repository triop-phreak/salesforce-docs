---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c398f53bfeeb3b517c0e1620177d9e809bb50d59a6f5001155bd486b7e8c4d7
title: View Devices with Mobile Device Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_device_management_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31afdd22fee979c1f68c030ae6ba1b63d0e4655eece16e37d20f424fd607b13
description: You can view devices using REST API, SOQL queries in Apex, or any other method that you use to interact with sObjects.
products:
  - Security
release: "264"
---
# View Devices with Mobile Device Tracking

You can view devices using REST API, SOQL queries in Apex, or any other method that you use to interact with sObjects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73356e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73356e62 ">To view user devices that access Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73356e62 ">View Devices</td>

          </tr>
        </tbody>
      </table>

Devices are exposed in the UserDevice and UserDeviceApplication sObjects. Use UserDevice to represent information that is unique to a device. Use UserDeviceApplication to represent information about applications installed on a device that is accessing Salesforce.

The device operating system provides a unique identifier that’s used to create the UserDevice object. iOS provides information that results in one UserDevice created for each combination of user and iOS app vendor. For example, if an iOS user installed the Salesforce App and the Salesforce Events app, one UserDevice is created because both apps are provided by Salesforce. Android provides information that results in a UserDevice created for each user and Android App. So if an Android user installs the Salesforce App and the Salesforce Events app, two UserDevice objects are created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The mobile device operating system doesn’t provide the International Mobile Equipment Identity (IMEI) number to the Salesforce API.

See [UserDevice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdevice.htm) and [UserDeviceApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userdeviceapplication.htm) in the Object Reference for Salesforce and Lightning Platform Developer Documentation.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

This REST API call retrieves all devices that have accessed your Salesforce org.

```
GET /services/data/v50.0/query/?q=SELECT+ID,DEVICETYPE,USER.USERNAME,LASTLOGINHISTORY.LOGINTIME+FROM+USERDEVICE
```

This REST API call retrieves only iOS devices that have accessed your org.

```
GET /services/data/v50.0/query/?q=SELECT+ID,User.Name+FROM+USERDEVICE+WHERE+PLATFORMTYPE='iOS'
```

#### See Also

- [Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5 "Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.")