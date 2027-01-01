---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 038a476b127887ff882ace2755470e761d508f8d5882b6b6d7f5f61aab0d72ff
title: Update the Authentication Provider for the Data Processing Engine Debug App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_auth_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_auth_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81b5214b6fa4e5c38c7a507c71714a36d41bf07c1c842ef209aaf4a17af94dd
description: Update the authentication provider for the Data Processing Engine Debug app with the consumer details of the ToolingAppDPE connected app.
products:
  - Manufacturing
release: "264"
---
# Update the Authentication Provider for the Data Processing Engine Debug App

Update the authentication provider for the Data Processing Engine Debug app with the consumer details of the ToolingAppDPE connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35597e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35597e63 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35597e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35597e63 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35597e63 ">Customize Application AND Manage Auth. Providers</td>

          </tr>
        </tbody>
      </table>

Note the consumer key and consumer secret of the ToolingAppDPE connected app.

1. From Setup, in the Quick Find box, enter Auth. Providers, and then select **Auth. Providers**.
2. Click **Edit** next to the ToolingAPIAuthDPE connected app.
3. Enter the consumer key value from the connected app definition.
4. Enter the consumer secret value from the connected app definition.
5. Select User Proof Key for Code Exchange (PKCE) Extension and other required fields.
    
    ![The Consumer Key and Consumer Secret on the Auth. Provider page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_auth_provider.png)
6. Save your changes.

Update the connected app configuration with the callback URL.