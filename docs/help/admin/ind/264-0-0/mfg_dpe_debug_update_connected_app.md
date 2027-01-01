---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd1d11893bcb8596ab382890f234c43551051503789cb52376798661c9056075
title: Update the ToolingAppDPE Connected App Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_update_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_update_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d63ab5488cea4a988dee9f60503d04961002e2815e488817f444e50b6da60087
description: Update the ToolingAppDPE connected app configuration with the callback URL from the associated authentication provider.
products:
  - Manufacturing
release: "264"
---
# Update the ToolingAppDPE Connected App Configuration

Update the ToolingAppDPE connected app configuration with the callback URL from the associated authentication provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99019e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99019e63 ">To modify a connected app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99019e63 ">
              <p>Customize Application AND either </p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>

          </tr>
        </tbody>
      </table>

Note the callback URL in the authentication provider associated with the ToolingAppDPE connected app.

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. Click **Edit** in the quick action menu next to ToolingAppDPE.
3. In the API Enable OAuth Setting section, enter the callback URL from the authentication provider.
    
    ![The Callback URL field in the Manage Connected Apps page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_callback_url_connected_app.png)
4. Save your changes.