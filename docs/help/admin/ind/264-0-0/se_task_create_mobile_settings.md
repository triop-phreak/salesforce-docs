---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 823057081bcfe1ae045799e1f36a4fd16c9518462b8fca505a18a83b0e78db5a
title: Configure Mobile Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_create_mobile_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_create_mobile_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb4949155145f30adc1687f4c8b9de7e7b92200c29d111403a8d9962a1f2e7dd
description: Define mobile settings that are applicable to all mobile devices by using the Configure Mobile Settings page.
products:
  - Consumer Goods
release: "264"
---
# Configure Mobile Settings

Define mobile settings that are applicable to all mobile devices by using the Configure Mobile Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2628e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2628e68 ">To configure mobile settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2628e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Sync Configuration** tab.
3. Click **Mobility Settings**.
4. If needed, activate PIN protection.
    
    If PIN protection is activated, field reps are required to set a PIN after the initialization of the mobile device.
    
    1. In the **PIN Protection** section, select **PIN Protection**.
    2. To specify the number of minutes after which the mobile app is deactivated, enter a value from 5 through 60.
        
        If the mobile app is deactivated, the field rep is required to enter the PIN to activate the app.
    3. To specify the number of digits of the PIN that a field rep is required to enter for reactivation, enter a value.
        
        The number of digits can be 4, 5, 6, 7 or 8.
    4. Select the type of user authentication.
5. In the Download Limits section, slide the bar to set the maximum file size that can be downloaded on a mobile device for the Consumer Goods Cloud offline mobile app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/images/icon_note.png)
    
    Note If the file limit in the named fetch tree is lower than the maximum file size, the file limit defined in the Where clause of a named fetch tree overrides the maximum file size.
6. To set the maximum time that an offline user can use the mobile app, in the Offline section, slide the bar for offline timeout.
    
    Users who exceed the timeout period are logged out of the mobile app.
7. To validate the user inputs from a mobile device with the field specifications defined by the app, select **Enabled**.
8. Copy the consumer key.
    1. From Setup, in the Quick Find box, enter Connected Apps, and then select **Manage Connected Apps**.
    2. In App Name, locate your app that is of the Connected app type. Click <down arrow icon> and select **View**.
        
        The Manage Connected Apps page opens.
    3. In **API (Enable OAuth Settings)** | **Consumer Key and Secret**, click **Manage Consumer Details**.
    4. Enter the authentication code. In Consumer Details, copy the consumer key value to the clipboard.
9. Copy the custom domain.
    1. From Setup, in the Quick Find box, enter Domains, and then select **Domains**.
        
        The list of domains shows your custom domains and the system-managed domains.
    2. Copy the appropriate custom domain to the clipboard.
10. In the Connected App QR Code section, enter the consumer key, custom domain, and callback URL.
    
    If the custom domain is provided and the callback URL isn’t, then the mobile app considers the custom domain suffixed by `/services/oauth2/success` as the callback URL. If both the custom domain and the callback URL aren’t provided, then the mobile app considers the domain login.salesforce.com suffixed by `/services/oauth2/success` as the callback URL.
    
    To set up a custom domain for your sandbox org, add the suffix .sandbox to the custom domain. For example, if mycompany is the custom domain, then enter mycompany.sandbox in **Custom Domain**.
11. To generate a QR Code, click **Generate QR Code**. Field reps can use the QR code to authenticate and launch the mobile app.
    
    Field reps can use the QR code to authenticate and launch the mobile app.
    
    To download, save, or print the QR Code, click **Print**.
12. Save your changes.