---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd073941161e33c1014d542171e146ff6aee0980a6cf57b690467309783ec036
title: Use Visualforce with Mobile Device Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_device_management_visualforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_device_management_visualforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd104e9213216bf0bd63937517a6886d09a35586ce6f5191758eab937f5a3287
description: In addition to configuring Mobile Device Tracking using APIs, you can interact with it through Apex and a Visualforce page.
products:
  - Security
release: "264"
---
# Use Visualforce with Mobile Device Tracking

In addition to configuring Mobile Device Tracking using APIs, you can interact with it through Apex and a Visualforce page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13513e44">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13513e44 ">To view user devices that access Salesforce:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13513e44 ">View Devices</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13513e44 ">To edit user devices:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13513e44 ">Manage Devices</td>
          </tr>
        </tbody>
      </table>

Create a Visualforce page for Mobile Device Tracking. See [Visualforce](https://help.salesforce.com/articleView?id=pages_about.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

This example Visualforce page lists devices for your Salesforce org.

![Mobile Device Tracking Visualforce page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/security_auth_ver_mobile_device_tracking_visualforce.png)

This code example shows the `UserDeviceWrapper` class required by the `UserDeviceController` class that powers the Visualforce page.

```
public class DeviceWrapper {
    public String id{get; set;}
    public String userName{get; set;}
    public String deviceType{get; set;}
    public String platformType{get; set;}
    public String status{get; set;}
}
```

This code example is the `UserDeviceController` that powers this Visualforce page.

```
public class UserDeviceController {
    private final List<DeviceWrapper> devices;
        public String targetId{get;set;}    
    
    public UserDeviceController() {
        targetId = '';
        List<UserDevice> rawDevices = [SELECT Id,User.Name,DeviceType,PlatformType,Status FROM UserDevice];
        devices = new List<DeviceWrapper>();
        for(UserDevice d : rawDevices) {
            DeviceWrapper a = new DeviceWrapper();
            a.id = d.id;
            a.userName = d.User.Name;
            a.deviceType = d.DeviceType;
            a.platformType = d.PlatformType;
            a.status = d.Status;
            devices.add(a);
        }
    }
    
    public List<DeviceWrapper> getDevice() {
        return devices;
    }
}
```

After the Apex controller is created, you create the following Visualforce page.

```
<apex:page controller="UserDeviceController" lightningStylesheets="true">
    <apex:sectionHeader title="Mobile Device Tracking"/>
    <apex:pageBlock>
        <apex:form >
            <apex:pageBlockTable value="{!device}" var="a">
                <apex:column value="{!a.id}" headerValue="Device ID" />
                <apex:column value="{!a.userName}" headerValue="User" />
                <apex:column value="{!a.deviceType}" headerValue="Device Type" />
                <apex:column value="{!a.platformType}" headerValue="Platform" />
                <apex:column value="{!a.status}" headerValue="Status" />
            </apex:pageBlockTable>
        </apex:form>
    </apex:pageBlock>
</apex:page>
```

#### See Also

- [Mobile Device Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_device_management.htm&release=264.0.0&type=5 "Mobile Device Tracking gives you greater control over your data security. You can track and monitor which mobile devices access your Salesforce org. You can revoke access from lost and stolen devices. And you can build processes and policies to define how devices access your org, such as requiring an approval request from the device before authorizing a login.")