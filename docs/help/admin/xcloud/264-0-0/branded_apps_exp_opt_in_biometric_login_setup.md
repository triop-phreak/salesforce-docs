---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54714d7b985e1e9617ce21c39390e7c6f967dfcc65f8a32a823d9cd5a8382bfe
title: Enable User Opt-In Biometric Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_opt_in_biometric_login_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_opt_in_biometric_login_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 090748c4d476077622d4d217838ef238884718d1a42516eea529ac71a374a663
description: To enable and configure User Opt-In Biometric Login, enter custom attributes to your Mobile Publisher for Experience Cloud app’s external client app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable User Opt-In Biometric Login

To enable and configure User Opt-In Biometric Login, enter custom attributes to your Mobile Publisher for Experience Cloud app’s external client app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26381e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26381e63 ">To update external clients:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26381e63 ">Customize Application AND either Modify All Data OR Manage External Client
              Apps</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Almost all Mobile Publisher apps were moved to the External Client App framework in the Summer '25 release. If your app is one of a few still using Connected Apps, [refer to the help documentation](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5&language=en_US) for any customizations you need to make.

User Opt-In Biometric Login (beta) is supported only on Mobile Publisher for Experience Cloud apps in iOS and Android app versions 12.2 or later.

Enter the required custom attributes on the Android external client app and the iOS external client app. To [test on the Playground app](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_getstarted.htm&release=264.0.0&type=5 "Before you can preview the in-app experience of your mobile Experience Cloud sites, you must download and install a managed package."), also enter the custom attributes on the Playground Android and iOS external client apps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Remember to wrap attribute values in quotation marks.

1. From Setup, in the Quick Find box, enter External Client App Manager, and then select **External Client App Manager**.
2. Select the external client app for the mobile app that you want to enable User Opt-In Biometric Login for.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_tip.png)
    
    Tip The name of the external client app is the name that you specified in the corresponding Mobile Publisher project.
3. Create a custom attribute that enables User Opt-In Biometric Login.
    
    1. In the Custom Attributes section, click the plus sign.
    2. For the attribute key, enter ENABLE\_OPT\_IN\_BIOMETRIC\_LOGIN.
    3. For the attribute value, enter "TRUE".
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note If you previously enabled Biometric ID App Unlock, you don’t need to remove the ENABLE\_BIOMETRICS\_UNLOCK custom attribute. You can keep the ENABLE\_BIOMETRICS\_UNLOCK custom attribute along with the new User Opt-In Biometric Login custom attributes.
4. Create another custom attribute so that users can fall back to entering a secondary authentication method such as a passcode or pattern after a certain number of failed biometric login attempts.
    1. In the Custom Attributes section, click the plus sign.
    2. For the attribute key, enter ENABLE\_BIOMETRIC\_LOGIN\_FALLBACK.
    3. For the attribute value, enter "TRUE".
5. Create another custom attribute that [sets the timeout value for biometric login](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_biometric_id_ios_android_time.htm&release=264.0.0&type=5 "By default, users must reenter biometric ID credentials when the app is in the background for more than 15 minutes. You can set your own time value requirement by adding a custom attribute. The value that you set applies to both User Opt-In Biometric Login (beta) and Biometric ID App Unlock.").
6. Save your changes.

After you enter the required external client app custom attributes, the User Opt-In Biometric Login feature is implemented at runtime. You don’t need to submit changes to your app’s Setup for Mobile Publisher project or wait for a new app build from Mobile Publisher.

To complete your app's opt-in biometric login configuration, create a button on your app's login screen that allows users to retrigger biometric login. With a biometric login button, your users can retry biometric login if the initial face or fingerprint recognition fails.

You can create a biometric login button in these ways:

- In Experience Builder, drag the Biometric Login Button component to your Experience Cloud site's app login screen. Customize the button's settings and style.
- Create a custom Lightning web component for the biometric login button. For a sample biometric login button, see [mobile-publisher-biometric-login-button](https://github.com/salesforce-experiencecloud/mobile-publisher-biometric-login-button) in the Salesforce Experience Cloud GitHub repository.