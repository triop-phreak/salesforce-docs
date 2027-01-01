---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61898cfca61d994f540da7a5b1de3499676e77e4f1190465f8f6a88701d036d8
title: Connected App for CRM Analytics on Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dae30b7b6800053fdd00b96c52cb9063c564b50d947f72e2e5b28c8821d4f31
description: Install the CRM Analytics App Package to allow your mobile clients to easily connect to your org. This package contains the Connected App component that gives you control over who’s logging in and how your mobile clients share images and links.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connected App for CRM Analytics on Mobile

Install the CRM Analytics App Package to allow your mobile clients to easily connect to your org. This package contains the Connected App component that gives you control over who’s logging in and how your mobile clients share images and links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125337e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125337e74 ">To install and configure Connected App:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125337e74 ">
                <span>Manage CRM Analytics</span>
              </td>

            </tr>
          </tbody>
        </table>

1. While logged in as an admin, navigate to:
    
    Production
    
    [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000cHCH](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000cHCH)
    
    Sandbox
    
    [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000cHCH](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tB0000000cHCH)
2. Select **Install for All Users**.
    
    If you install the Connected App only for certain roles, then only those clients are subject to your policies.
3. Click **Done**, then click the Salesforce Analytics App Package and then **View Components**.
4. Select iOS or Android. To configure policies and other settings, click **Edit**. When you’re finished, save your changes.
    
    For more information about Connected App settings, see [Edit a Connected App](https://help.salesforce.com/apex/HTViewHelpDoc?id=connected_app_edit_parent.htm&language=en_US).
5. If you want to disable sharing options for mobile users, click **New** in the Custom Attributes section.
    
    All sharing options are enabled by default. To disable an option, add its attribute key and enter “false” for the attribute value. See the table for the supported attribute keys.
    
      
    | Attribute Key | Mobile clients can | Mobile Device |
    | --- | --- | --- |
    | CACHE\_QUERY\_RESULTS | Store query cache results to disk | iOS |
    | OFFLINE\_BETA | Store data for offline access | iOS |
    | SHARE\_IMAGE\_AIRDROP | Share images via AirDrop | iOS |
    | SHARE\_IMAGE\_CAMERAROLL | Share images to Camera Roll | iOS |
    | SHARE\_IMAGE\_OPEN | Share images to other apps and activities | iOS |
    | SHARE\_IMAGE\_S1 | Share images to Salesforce | iOS |
    | SHARE\_IMAGE\_EMAIL | Share images via email | iOS |
    | SHARE\_LINK\_NFC | Share links via Near Field Communication (NFC) | Android |
    | SHARE\_LINK\_BLUETOOTH | Share links via Bluetooth | Android |
    | SHARE\_LINK\_AIRDROP | Share links via AirDrop | iOS |
    | SHARE\_LINK\_CLIPBOARD | Share links to Clipboard | iOS and Android |
    | SHARE\_LINK\_S1 | Share links to Salesforce | iOS and Android |
    | SHARE\_LINK\_EMAIL | Share links via email | iOS and Android |
    | SPOTLIGHT\_SEARCH | See CRM Analytics assets in Spotlight search results | iOS |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note To apply custom attributes to connected users, you can revoke them and ask them to reconnect.
6. To view and control how mobile clients connect to your CRM Analytics-enabled org, from Setup, in the Quick Find box, enter Connected Apps, and then select **Connect Apps OAuth Usage**.
    
    You can block user sessions, revoke individual users, and drill in to user details. For more information, see [Monitoring Usage for a Connected App](https://help.salesforce.com/apex/HTViewHelpDoc?id=connected_app_monitor.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note For certificate-based authentication, users must set their desktop browsers to allow cookies.

For extra security, use Mobile Device Management (MDM) with the option to show only authorized hosts. The "OnlyShowAuthorizedHosts" key allows you to hide the “Add New Account” plus sign in the mobile app. For more information, see [Using MDM with Salesforce Mobile SDK Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-mdm.html).