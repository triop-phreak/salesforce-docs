---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 072f86fcf8d3ac89b8e0c470cd5b1a281792d825487ca2daec7c9998379075cb
title: Create the ToolingAppDPE Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_create_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_create_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093e965dba7cc2ea98945d2806fac03d15ddec9166e572c18ea1c6ae6f87d227
description: Create a connected app after you install the Data Processing Engine Debug package. A connected app is a framework that enables an external application to integrate with Salesforce by using APIs and standard protocols.
products:
  - Manufacturing
release: "264"
---
# Create the ToolingAppDPE Connected App

Create a connected app after you install the Data Processing Engine Debug package. A connected app is a framework that enables an external application to integrate with Salesforce by using APIs and standard protocols.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23552e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23552e63 ">To create a connected app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23552e63 ">
              <p>Customize Application AND either </p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Turn on **Allow creation of connected apps**, if it's off.
3. Click **New Connected App**.
4. Provide these details.
    
    1. Enter ToolingAppDPE as the connected app name.
    2. Press Tab to fill the API name.
    3. Enter your email address.
    4. Enter Connected App for Data Processing Engine Debug as the description.
    5. Select **Enable OAuth Settings**.
    6. Enter https://login.salesforce.com as a placeholder for the callback URL.
        
        You must change the callback URL later.
    7. From Available OAuth Scopes, select **Full access (full)** and **Perform requests at any time (refresh\_token, offline\_access)** and add them to Selected OAuth Scopes.
    
    ![The Manage Connected Apps page in Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_connected_app.png)
5. Save your changes.
6. Click **Continue**.
7. Click **Manage Consumer Details**.
    
    ![The Manage Consumer Details button on the Manage Connected Apps page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_consumer_details.png)
    
    A new window opens and a verification code is sent to your registered email address.
8. Enter the verification code, and click **Verify**.
    
    ![The access verification page for the connected app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_connected_app_verify.png)

Note the consumer key and consumer secret. You’ll update the authentication provider for the connected app with these details.